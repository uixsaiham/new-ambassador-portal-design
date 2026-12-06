/* CommonJS is required here to load and render TypeScript screen modules in Node. */
/* eslint-disable @typescript-eslint/no-require-imports */
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const Module=require('node:module');
const ts=require('typescript');
const root=path.resolve(__dirname,'..');
const originalResolve=Module._resolveFilename;
Module._resolveFilename=function(request,parent,...args){return originalResolve.call(this,request.startsWith('@/')?path.join(root,'src',request.slice(2)):request,parent,...args);};
for(const ext of ['.ts','.tsx'])require.extensions[ext]=(module,filename)=>module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText,filename);
require.extensions['.css']=(module)=>{module.exports={__esModule:true,default:new Proxy({},{get:(_,key)=>String(key)})};};
const React=require('react');
const {renderToStaticMarkup}=require('react-dom/server');
const catalog=require('../src/app/app-v3/catalog.json');
const {buttonRoutes,extraEdges,groups}=require('../src/app/app-v3/flow.ts');
const {FlowProvider,initialData}=require('../src/app/app-v3/flow-runtime.tsx');
const renders={};
for(const screen of catalog){const file=screen.existing?path.join(root,'src/components/landing/mobile-preview',screen.existing+'.tsx'):path.join(root,'src/app/app-v3/screens',screen.component+'.tsx');const Component=require(file).default;renders[screen.component]=renderToStaticMarkup(React.createElement(FlowProvider,{data:initialData,setValue:()=>{}},React.createElement(Component)));}
if(process.env.APP_V3_AUDIT)fs.writeFileSync(process.env.APP_V3_AUDIT,JSON.stringify(renders));
test('all 31 screens render actual markup and reference non-empty local assets',()=>{
 assert.equal(catalog.length,31);
 for(const screen of catalog){const html=renders[screen.component];assert.ok(html.includes('data-node-id="'+screen.id+'"'),screen.component+' has its Figma root');assert.ok(html.length>1500,screen.component+' is not blank');assert.ok(!html.includes('https://www.figma.com/api/mcp/asset/'),screen.component+' has no temporary asset URLs');for(const [,src]of html.matchAll(/src="([^\"]+)"/g)){if(src.startsWith('/landing/')||src.startsWith('/app/'))assert.ok(fs.statSync(path.join(root,'public',src)).size>0,src);}}
});
test('each configured button transition corresponds to a real rendered Figma button',()=>{
 for(const [screen,routes]of Object.entries(buttonRoutes))for(const [label,next]of Object.entries(routes)){assert.ok(renders[screen].includes('data-name="Button · '+label.replaceAll('&','&amp;')+'"'),screen+': '+label);assert.ok(renders[next],next+' is implemented');}
});
test('every imported screen is reachable from Splash, including review outcomes and admin handoffs',()=>{
 const visited=new Set();const queue=['Splash'];while(queue.length){const current=queue.shift();if(visited.has(current))continue;visited.add(current);queue.push(...Object.values(buttonRoutes[current]??{}),...(extraEdges[current]??[]));}
 for(const screen of catalog)assert.ok(visited.has(screen.component),screen.component+' is reachable');
 assert.deepEqual(new Set(groups.flatMap(group=>group.screens)),new Set(catalog.map(screen=>screen.component)));
});
test('signup and payout inputs are editable and OTP is split into six accessible fields',()=>{
 for(const [screen,label]of [['JoinMobile','Mobile number'],['JoinProfile','Full name'],['AddReferral','Full name'],['PayoutAccount','Account number'],['RequestPayout','Payout amount']])assert.ok(renders[screen].includes('aria-label="'+label+'"'),screen+' exposes '+label);
 assert.equal([...renders.JoinCode.matchAll(/aria-label="Verification digit/g)].length,6);
 assert.ok(renders.VerificationChecklist.includes('aria-label="Yearly budget"'));
});
test('shared mobile screens preserve Figma defaults and accept live local profile and balance values',()=>{
 const Home=require('../src/components/landing/mobile-preview/Home.tsx').default;
 const Wallet=require('../src/components/landing/mobile-preview/Wallet.tsx').default;
 const home=renderToStaticMarkup(React.createElement(Home,{name:'Sadia Akter',available:100,pending:27600,paid:3500}));
 assert.ok(home.includes('Sadia'));assert.ok(home.includes('27,600'));assert.ok(home.includes('3,500'));
 const wallet=renderToStaticMarkup(React.createElement(Wallet,{available:100,pending:27600,paid:3500}));
 assert.ok(wallet.includes('27,600'));assert.ok(wallet.includes('3,500'));
});
test('every configured control points at a real Figma node and uses a supported action',()=>{
 const bindings=require('../src/app/app-v3/control-bindings.json');const kinds=new Set(['button','back','tab','referral','campaign','admin-nav','filter','upload-source','test','preview-file','notification','share','method','upload','search','go','copy','qr','consent','edit-profile','logout','advisor','unlock','language','message-language','setting','remove-file','export','reset-password','change-mobile','resend-code','read-notifications','activity','edit-message','account-type','amount','keypad','admin-row','admin-filter','evidence','account-list','support','replace','reminder','select']);
 for(const[screen,map]of Object.entries(bindings))for(const[id,action]of Object.entries(map)){assert.ok(renders[screen].includes('data-node-id="'+id+'"'),screen+' contains '+id);assert.ok(kinds.has(action.split(':')[0]),action+' has an implementation');}
});
test('every visible anchor has a bound action, a bound parent, or an independently working child',async()=>{
 const {Window}=await import('happy-dom');const window=new Window();const bindings=require('../src/app/app-v3/control-bindings.json');const missing=[];
 for(const [screen,html]of Object.entries(renders)){const parent=window.document.createElement('div');parent.innerHTML=html;
 for(const link of parent.querySelectorAll('a:not([href])')){let node=link,found=false;while(node&&node!==parent){if(bindings[screen]?.[node.getAttribute('data-node-id')]){found=true;break;}node=node.parentElement;}if(!found)found=[...link.querySelectorAll('[data-node-id]')].some(child=>bindings[screen]?.[child.getAttribute('data-node-id')]);if(!found)missing.push(screen+': '+link.getAttribute('data-node-id')+' '+link.getAttribute('data-name'));}}
 assert.deepEqual(missing,[]);await window.happyDOM.cancelAsync();
});
test('payout ledger transitions are validated, idempotent, and return held funds on cancellation',()=>{
 const{updateLedger,balances,validateAmount}=require('../src/app/app-v3/demo-model.ts');let data={...initialData,amount:'2000'};data=updateLedger(data,'request');assert.deepEqual(balances(data),{available:100,pending:27600,paid:1500});assert.ok(validateAmount(data));data=updateLedger(data,'approve');data=updateLedger(data,'paid');assert.deepEqual(balances(data),{available:100,pending:25600,paid:3500});assert.deepEqual(updateLedger(data,'paid'),data);
 let cancelled=updateLedger({...initialData,amount:'1000'},'request');cancelled=updateLedger(cancelled,'cancel');assert.deepEqual(balances(cancelled),{available:2100,pending:25600,paid:1500});assert.deepEqual(updateLedger(cancelled,'cancel'),cancelled);
 assert.throws(()=>updateLedger({...initialData,amount:'3000'},'request'),/exceeds/);
});
test('lead credit cannot be claimed twice and transient secrets are never persisted',()=>{
 const{updateLedger,snapshot,safeStoredData}=require('../src/app/app-v3/demo-model.ts');const first=updateLedger({...initialData,selectedReferral:'test-student'},'verify');const second=updateLedger(first,'verify');assert.equal(second.available,'2400');const persisted=safeStoredData(snapshot({...second,resetPassword:'secret',resetConfirm:'secret',otp:'123456',credentialsPassword:'secret'}));assert.equal(persisted.resetPassword,undefined);assert.equal(persisted.credentialsPassword,undefined);assert.equal(persisted.otp,undefined);assert.equal(persisted.available,'2400');
});


test('email codes enforce purpose, recipient, expiry, five attempts, and one-time use',()=>{
 const {emailChallenge,verifyEmailCode}=require('../src/app/app-v3/auth-model.ts');
 const now=1000;
 let proof=emailChallenge(' student@example.com ','register',now);
 assert.equal(proof.resendAt,now+60000);
 assert.match(verifyEmailCode(proof,'other@example.com','register','123456',now),/Request a new/);
 assert.match(verifyEmailCode(proof,'student@example.com','reset','123456',now),/Request a new/);
 for(let attempt=0;attempt<5;attempt++)assert.ok(verifyEmailCode(proof,'student@example.com','register','111111',now));
 assert.match(verifyEmailCode(proof,'student@example.com','register','123456',now),/Too many/);
 proof=emailChallenge('student@example.com','register',now);
 assert.match(verifyEmailCode(proof,'student@example.com','register','123456',now+600000),/expired/);
 proof=emailChallenge('student@example.com','register',now);
 assert.equal(verifyEmailCode(proof,'STUDENT@example.com','register','123456',now),'');
 assert.match(verifyEmailCode(proof,'student@example.com','register','123456',now),/Request a new/);
});
test('contact numbers accept Bangladesh international format without verification',()=>{
 const {validContactPhone,phoneKey}=require('../src/app/app-v3/auth-model.ts');
 assert.ok(validContactPhone('+8801812345678'));assert.ok(validContactPhone('01812345678'));assert.equal(phoneKey('+8801812345678'),'1812345678');assert.equal(validContactPhone('01234567890'),false);
});

test('Home derives totals and stages from records and handles an empty account',()=>{
 const Home=require('../src/components/landing/mobile-preview/Home.tsx').default;
 const records=[{id:'one',name:'Sample Friend',course:'Computing',stage:'Applied',needs:'English certificate',createdAt:'2026-12-01',mobile:''},{id:'two',name:'Another Friend',course:'Business',stage:'Enrolled',needs:'',createdAt:'2026-12-01',mobile:''}];
 const html=renderToStaticMarkup(React.createElement(Home,{name:'',available:450,pending:300,paid:900,records}));
 assert.ok(html.includes('Ambassador'));assert.ok(html.includes('Sample needs a hand.'));assert.ok(html.includes('referral:one'));assert.ok(html.includes('reminder:Sample Friend'));assert.ok(html.includes('450'));assert.ok(!html.includes('clicks this week'));assert.ok(!html.includes('Thu, 10 December'));assert.ok(!html.includes('See all 9'));assert.ok(!html.includes('50% tuition'));
 const empty=renderToStaticMarkup(React.createElement(Home,{records:[],available:0,pending:0,paid:0}));
 assert.ok(empty.includes("caught up"));assert.ok(empty.includes('Your first introduction'));assert.ok(!empty.includes('referral:Rafiul'));
});


test('verified sample referrals keep their status after selection changes and reload',()=>{
 const {updateLedger,selectReferral,snapshot,safeStoredData,allReferrals}=require('../src/app/app-v3/demo-model.ts');
 let data=updateLedger({available:'2100',pending:'0',paid:'0',selectedReferral:'arif'},'verify');
 data=selectReferral(data,'rafiul');data=selectReferral(safeStoredData(snapshot(data)),'arif');
 assert.equal(data.selectedStage,'Potential');assert.equal(data.selectedNeeds,'');assert.equal(allReferrals(data).find(record=>record.id==='arif').stage,'Potential');
 const corrected=updateLedger({...data,verificationReason:'Replace the transcript'},'reject-lead');
 assert.equal(selectReferral(corrected,'arif').selectedNeeds,'Replace the transcript');
});
test('new payout summaries use the draft while historical receipts keep their own identity',()=>{
 const {payoutDetails}=require('../src/app/app-v3/demo-model.ts');
 const data={amount:'1000',requestAmount:'2000',method:'Bank',requestMethod:'bKash',payoutId:'REQ-10583',requestSequence:'10583',paymentReference:'NEW-REFERENCE',receiptMode:'historical'};
 const draft=payoutDetails({...data,activeScreen:'ReviewPayout'});
 assert.equal(draft.amount,1000);assert.equal(draft.method,'Bank');assert.equal(draft.id,'REQ-10584');
 const old=payoutDetails({...data,activeScreen:'PayoutPaid'});
 assert.equal(old.amount,1500);assert.equal(old.method,'bKash');assert.equal(old.id,'REQ-10582');assert.equal(old.reference,'9KX4A2B7QH');
});


test('phone formatting groups local, international and masked numbers consistently',()=>{
 const {formatPhone,formatPhoneNational,formatPhoneText,phoneInputValue}=require('../src/app/app-v3/phone-format.ts');
 for(const value of ['01712345678','1712345678','+8801712345678','+880 1712 345 678','008801712345678']){
  assert.equal(formatPhoneNational(value),'1712 345 678');assert.equal(formatPhone(value),'+880 1712 345 678');assert.equal(phoneInputValue(value),'+8801712345678');
 }
 assert.equal(formatPhone(''),'');assert.equal(formatPhoneText('bKash · 01712-•••678'),'bKash · +880 1712 ••• 678');
 assert.equal(formatPhoneText('Call +880 1819 224 466'),'Call +880 1819 224 466');assert.equal(formatPhoneText('01712-345678'),'+880 1712 345 678');
 assert.equal(formatPhoneText('REQ-10582 · ৳1,500'),'REQ-10582 · ৳1,500');
});

test('mobile tiers follow portal thresholds and count only qualified referral stages',()=>{
 const {mobileTierProgress}=require('../src/app/app-v3/tier-model.ts');
 const {seedReferrals}=require('../src/app/app-v3/demo-model.ts');
 const referralUpdates=JSON.stringify(Object.fromEntries(seedReferrals.map(record=>[record.id,{stage:'Enquired'}])));
 for(const [count,name,remaining] of [[0,'Standard',10],[9,'Standard',1],[10,'Bronze',15],[24,'Bronze',1],[25,'Silver',25],[50,'Gold',50],[100,'Platinum',0],[105,'Platinum',0]]){
  const newReferrals=JSON.stringify(Array.from({length:count},(_,i)=>({id:'tier-'+i,name:'Test',stage:'Potential'})));
  const result=mobileTierProgress({referralUpdates,newReferrals});
  assert.equal(result.current.name,name);assert.equal(result.remaining,remaining);assert.ok(result.percent>=0&&result.percent<=100);
 }
});

test('tier stack preserves all four headers when the final card reaches the bottom boundary',()=>{
 const {tierStackOffsets}=require('../src/app/app-v3/tier-stack.ts');
 const tops=[0,232,414,596],heights=[220,170,170,170];
 for(const listTop of [-400,-500,-650]){
  const offsets=tierStackOffsets(tops,heights,listTop,listTop+766,118);
  const positions=tops.map((top,index)=>listTop+top+offsets[index]);
  for(let index=1;index<positions.length;index++)assert.equal(positions[index]-positions[index-1],54);
  assert.equal(positions[3]+170,listTop+766);
 }
 assert.deepEqual(tierStackOffsets(tops,heights,200,966,118),[0,0,0,0]);
});

test('profile photo rejects unsupported and oversized files and survives local profile storage',async()=>{
 const {prepareProfilePhoto,ProfileAvatar}=require('../src/app/app-v3/ProfilePhoto.tsx');
 await assert.rejects(prepareProfilePhoto({type:'application/pdf',size:10}),/JPG, PNG or WebP/);
 await assert.rejects(prepareProfilePhoto({type:'image/jpeg',size:6*1024*1024}),/smaller than 5 MB/);
 const {snapshot,safeStoredData}=require('../src/app/app-v3/demo-model.ts');
 const photo='data:image/jpeg;base64,TEST';const data={...initialData,profilePhoto:photo,profileName:'Saiham Hossain'};
 assert.equal(safeStoredData(snapshot(data)).profilePhoto,photo);
 const avatar=renderToStaticMarkup(React.createElement(FlowProvider,{data,setValue:()=>{}},React.createElement(ProfileAvatar)));
 assert.ok(avatar.includes(photo));
 const removed=renderToStaticMarkup(React.createElement(FlowProvider,{data:{...data,profilePhoto:''},setValue:()=>{}},React.createElement(ProfileAvatar)));
 assert.match(removed,/SH/);assert.ok(!removed.includes(photo));
});
