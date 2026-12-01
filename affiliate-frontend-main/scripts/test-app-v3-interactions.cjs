/* CommonJS loads the editable TypeScript screens directly into a simulated DOM. */
/* eslint-disable @typescript-eslint/no-require-imports */
const {test,before,after}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const Module=require('node:module');const ts=require('typescript');
const rootPath=path.resolve(__dirname,'..');const originalResolve=Module._resolveFilename;Module._resolveFilename=function(request,parent,...args){return originalResolve.call(this,request.startsWith('@/')?path.join(rootPath,'src',request.slice(2)):request,parent,...args);};
for(const extension of ['.ts','.tsx'])require.extensions[extension]=(module,filename)=>module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText,filename);
require.extensions['.css']=(module,filename)=>{module.exports={__esModule:true,default:new Proxy({},{get:(_,key)=>String(key)})};};
let win,React,createRoot,Workspace,root,host,clipboard='',opened=[];const originalLoad=Module._load;
Module._load=function(request,parent,...args){
 if(request==='next/dynamic')return {__esModule:true,default:loader=>{const Component=React.lazy(loader);return props=>React.createElement(React.Suspense,{fallback:React.createElement('span',{'data-loading':true},'Loading')},React.createElement(Component,props));}};
 if(request==='next/link')return {__esModule:true,default:({children,...props})=>React.createElement('a',props,children)};
 if(request==='next/image')return {__esModule:true,default:({unoptimized,preload,fill,priority,...props})=>React.createElement('img',props)};
 if(request==='qrcode')return {__esModule:true,default:{toDataURL:async()=> 'data:image/png;base64,aGVsbG8='}};
 return originalLoad.call(this,request,parent,...args);
};
before(async()=>{
 const {Window}=await import('happy-dom');win=new Window({url:'http://localhost:3000/app-v3',width:1200,height:1000});
 for(const name of ['window','document','navigator','localStorage','HTMLElement','HTMLInputElement','HTMLSelectElement','HTMLTextAreaElement','MutationObserver','Event','MouseEvent','KeyboardEvent','InputEvent','File','Blob','Node','Element','getComputedStyle'])Object.defineProperty(globalThis,name,{configurable:true,writable:true,value:name==='window'?win:name==='document'?win.document:typeof win[name]==='function'&&name==='getComputedStyle'?win[name].bind(win):win[name]});
 globalThis.IS_REACT_ACT_ENVIRONMENT=true;globalThis.requestAnimationFrame=callback=>setTimeout(()=>callback(performance.now()),16);globalThis.cancelAnimationFrame=clearTimeout;
 globalThis.ResizeObserver=class {observe(){}disconnect(){}};
 Object.defineProperty(win.HTMLElement.prototype,'clientWidth',{configurable:true,get(){return String(this.className).includes('desktop')?1000:390;}});Object.defineProperty(win.HTMLElement.prototype,'clientHeight',{configurable:true,get(){return 844;}});
 win.HTMLElement.prototype.scrollTo=function(options){this.scrollTop=options?.top??0;};win.HTMLElement.prototype.scrollIntoView=function(){};
 Object.defineProperty(win.navigator,'clipboard',{configurable:true,value:{writeText:async value=>{clipboard=value;}}});win.open=(...args)=>{opened.push(args);return null;};
 URL.createObjectURL=()=> 'blob:local-demo-'+Math.random();URL.revokeObjectURL=()=>{};
 React=require('react');createRoot=require('react-dom/client').createRoot;Workspace=require('../src/app/app-v3/workspace.tsx').default;
});
after(async()=>{if(root)await React.act(async()=>root.unmount());await win.happyDOM.cancelAsync();});
async function flush(){await React.act(async()=>{await new Promise(resolve=>setTimeout(resolve,15));});}
async function mount(screen='Splash',preserve=false){if(root)await React.act(async()=>root.unmount());if(!preserve)win.localStorage.clear();win.history.replaceState(null,'','/app-v3'+(screen==='Splash'?'':'?screen='+screen));host=win.document.createElement('div');win.document.body.replaceChildren(host);root=createRoot(host);await React.act(async()=>root.render(React.createElement(Workspace)));await expectScreen(screen);}
function current(){return host.querySelector('[data-flow-screen]')?.getAttribute('data-flow-screen');}
async function expectScreen(screen){for(let i=0;i<30;i++){await flush();if(current()===screen&&!host.querySelector('[data-flow-screen] [data-loading]'))return;}assert.equal(current(),screen);assert.ok(!host.querySelector('[data-loading]'),'screen finished loading');}
function action(value){return [...host.querySelectorAll('[data-flow-action],[data-auth-submit]')].find(node=>node.dataset.flowAction===value||node.dataset.authSubmit===value);}
async function click(value){let node=action(value);for(let i=0;!node&&i<10;i++){await flush();node=action(value);}assert.ok(node,'control '+value+' exists on '+current());await React.act(async()=>node.click());await flush();}
async function textInput(label,value){const input=[...host.querySelectorAll('input,textarea,select')].find(node=>node.getAttribute('aria-label')===label);assert.ok(input,'input '+label+' exists');await React.act(async()=>{const proto=input.tagName==='TEXTAREA'?win.HTMLTextAreaElement.prototype:input.tagName==='SELECT'?win.HTMLSelectElement.prototype:win.HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(input,value);input.dispatchEvent(new win.Event(input.tagName==='SELECT'?'change':'input',{bubbles:true}));});await flush();return input;}
async function buttonText(text){const button=[...host.querySelectorAll('button')].find(node=>node.textContent.trim()===text);assert.ok(button,'button '+text+' exists');await React.act(async()=>button.click());await flush();}
async function go(screen){const button=[...host.querySelectorAll('nav[aria-label="Browse every Figma screen"] button')].find(node=>node.textContent.includes(require('../src/app/app-v3/catalog.json').find(entry=>entry.component===screen).name));assert.ok(button);await React.act(async()=>button.click());await expectScreen(screen);}
function saved(){return JSON.parse(win.localStorage.getItem('varsity-app-v3-local-demo')||'{}');}

test('Profile rows, settings, editing, language, and persistence operate without opening referral detail',async()=>{
 await mount('Profile');await click('setting:faceId');assert.equal(saved().faceId,'no');await click('edit-profile');await expectScreen('JoinProfile');await textInput('Full name','Sadia Jahan');await click('button:Create account');await expectScreen('Profile');assert.ok(host.textContent.includes('Sadia Jahan'));
 await click('language:choose');assert.ok(host.querySelector('[role=dialog]'));await buttonText('বাংলা');assert.equal(saved().language,'bn');assert.ok(host.textContent.includes('প্রোফাইল'));
 await mount('Profile',true);assert.equal(saved().profileName,'Sadia Jahan');assert.equal(action('setting:faceId').getAttribute('aria-checked'),'false');
});
test('email signup requires contact details, email proof, password and explicit consent without SMS',async()=>{
 await mount();await React.act(async()=>win.dispatchEvent(new win.Event('app-v3:splash-complete')));await expectScreen('OnboardingLink');await click('button:Next');await expectScreen('OnboardingRewards');await click('button:Get started — it’s free');await expectScreen('JoinMobile');
 assert.equal(action('button:Send code').disabled,true);
 await textInput('Email address','sadia@example.com');await textInput('Mobile number','+8801812345678');
 await click('button:Send code');await expectScreen('JoinCode');assert.ok(host.textContent.includes('sadia@example.com'));assert.ok(!host.textContent.includes('SMS code'));
 await textInput('Verification digit 1','111111');await click('button:Verify');assert.equal(current(),'JoinCode');assert.ok(host.querySelector('[role=alert]'));
 await textInput('Verification digit 1','123456');await click('button:Verify');await expectScreen('JoinProfile');
 assert.equal(action('button:Create account').disabled,true);await textInput('Full name','Sadia Akter');await textInput('Password','NewLocalPass123');
 assert.equal(action('button:Create account').disabled,true);
 await React.act(async()=>host.querySelector('input[aria-label="Accept Rewards Terms and Privacy Policy"]').click());
 await click('button:Create account');await expectScreen('Home');assert.ok(host.textContent.includes('Sadia'));assert.equal(saved().authenticated,'yes');assert.equal(saved().credentialsEmail,'sadia@example.com');assert.ok(saved().passwordHash);assert.equal(saved().password,undefined);assert.equal(saved().otp,undefined);
 await mount('SignIn',true);await textInput('Email or mobile number','SADIA@example.com');await textInput('Password','NewLocalPass123');await click('button:Sign in');await expectScreen('FaceUnlock');await click('unlock');await expectScreen('Home');
});
test('adding a referral requires documents, stores the new row, and credits verification once',async()=>{
 await mount('AddReferral');await textInput('Friend’s full name','Rahim Islam');await textInput('Mobile number','01812345678');await click('button:Continue');await expectScreen('ReferralDocuments');await click('button:Submit referral');assert.ok(host.querySelector('[role=alert]'));
 await buttonText('Use sample document');await expectScreen('ReferralTestType');await click('test:IELTS');await expectScreen('ReferralDocuments');await click('button:Submit referral');await expectScreen('VerificationChecklist');await textInput('Yearly budget','৳18–22 lakh per year');await click('button:Submit for verification');await expectScreen('VerificationReview');await buttonText('Preview verified');await expectScreen('VerificationApproved');assert.equal(saved().available,'2400');await click('button:View wallet');await expectScreen('Wallet');await go('Referrals');assert.ok(host.textContent.includes('Rahim Islam'));const record=JSON.parse(saved().newReferrals)[0];await click('referral:'+record.id);await expectScreen('ReferralDetail');assert.ok(host.textContent.includes('Rahim Islam'));assert.equal(saved().available,'2400');
});
test('payout submission, cancellation, finance approval, and receipt viewing preserve the ledger',async()=>{
 await mount('Wallet');await click('button:Withdraw');await expectScreen('RequestPayout');await click('amount:1000');await click('method:Bank');await click('button:Continue');await expectScreen('ReviewPayout');await click('button:Send request');await expectScreen('FaceUnlock');await click('unlock');await expectScreen('PayoutReview');assert.equal(saved().available,'1100');assert.equal(saved().pending,'26600');await click('button:Cancel request');await buttonText('Cancel payout request');await expectScreen('Wallet');assert.equal(saved().available,'2100');assert.equal(saved().pending,'25600');
 await click('button:Withdraw');await expectScreen('RequestPayout');await click('amount:1500');await click('button:Continue');await expectScreen('ReviewPayout');await click('button:Send request');await expectScreen('FaceUnlock');await click('unlock');await expectScreen('PayoutReview');await buttonText('Preview paid');await expectScreen('PayoutPaid');assert.equal(saved().available,'600');assert.equal(saved().paid,'3000');assert.equal(saved().pending,'25600');
 await go('Notifications');await click('notification:৳1,500');await expectScreen('PayoutPaid');assert.equal(saved().available,'600');assert.equal(saved().paid,'3000');
});
test('search/filter states, clipboard, file removal, notifications, and support controls respond',async()=>{
 await mount('Campaigns');await click('filter:Canada');assert.equal(action('filter:Canada').getAttribute('aria-pressed'),'true');assert.ok(host.querySelector('[data-name="Campaign / WESTMOOR BUSINESS SCHOOL · UK"]').hidden);await click('search');await textInput('Search this screen','no such university');await buttonText('Done');assert.ok(host.textContent.includes('No results match'));
 await go('Home');await click('copy:referral');assert.equal(clipboard,'http://localhost:3000/r/NUSR814');await click('qr:referral');assert.ok(host.querySelector('[role=dialog] img'));await buttonText('Done');await go('Notifications');await click('read-notifications');assert.equal(saved().notificationsRead,'yes');await go('Profile');await click('support:help');await textInput('Subject','Testing help');await textInput('Message','Please explain this local demo.');await buttonText('Save support request');assert.equal(JSON.parse(saved().supportRequests).length,1);
});
test('document slots accept local files, preview them, and remove them without uploading',async()=>{
 await mount('ReferralDocuments');await click('remove-file:auto');assert.equal(saved().ssc,'');await click('preview-file:ssc');const input=host.querySelector('input[type=file]');const transfer=new win.DataTransfer();transfer.items.add(new win.File(['local preview'],'ssc-photo.png',{type:'image/png'}));await React.act(async()=>{Object.defineProperty(input,'files',{configurable:true,value:transfer.files});input.dispatchEvent(new win.Event('change',{bubbles:true}));});await flush();assert.equal(saved().ssc,'ssc-photo.png');await click('preview-file:ssc');assert.ok(host.querySelector('[role=dialog] img[src^="blob:"]'));await buttonText('Done');await click('remove-file:auto');assert.equal(saved().ssc,'');
});
test('reminders and advisor messages save locally and WhatsApp opens a composer without sending',async()=>{
 await mount('Referrals');await click('button:Remind');await textInput('Message','Please send the outstanding certificate.');await buttonText('Open WhatsApp composer');assert.ok(opened.at(-1)[0].startsWith('https://wa.me/?text='));await buttonText('Save reminder');assert.equal(JSON.parse(saved().messages)[0].text,'Please send the outstanding certificate.');await click('referral:Tasnia Rahman');await expectScreen('ReferralDetail');assert.ok(host.textContent.includes('Tasnia Rahman'));await click('advisor');await textInput('Message','Can you explain the offer?');await buttonText('Save message');assert.equal(JSON.parse(saved().messages).length,2);assert.ok(host.querySelector('[role=dialog]').textContent.includes('Can you explain the offer?'));
});
test('email password reset verifies the registered email and signs in with the new hashed credential',async()=>{
 await mount('SignIn');await textInput('Password','wrong');await click('button:Sign in');assert.ok(host.querySelector('[role=alert]'));await buttonText('Forgot?');await expectScreen('JoinMobile');
 await textInput('Email address','nusrat.jahan@du.ac.bd');await click('button:Send code');await expectScreen('JoinCode');await textInput('Verification digit 1','123456');await click('button:Verify');
 await textInput('New password','NewLocalPass123');await textInput('Confirm new password','NewLocalPass123');await buttonText('Save password');await expectScreen('Home');
 assert.equal(saved().resetPassword,undefined);assert.ok(saved().passwordHash);assert.equal(saved().credentialsPassword,undefined);
 await mount('SignIn',true);await textInput('Password','NewLocalPass123');await click('button:Sign in');await expectScreen('FaceUnlock');await click('unlock');await expectScreen('Home');
});

test('campaign selection changes the detail screen and QR/share copy uses the selected campaign',async()=>{
 await mount('Campaigns');await click('campaign:WESTMOOR BUSINESS SCHOOL · UK');await expectScreen('CampaignDetail');assert.ok(host.textContent.includes('January MBA — no GMAT required'));await click('button:Share campaign');await expectScreen('ShareSheet');await click('button:Copy');assert.equal(clipboard,'https://va.link/nusrat24/wm');await click('message-language:en');await textInput('Campaign message','A local edited campaign message.');await click('share:More');assert.ok(clipboard.includes('A local edited campaign message.'));
});

test('Google signup skips code verification, requires a contact number and explicit policy consent',async()=>{
 await mount('JoinMobile');await buttonText('Continue with Google');await textInput('Google full name','Farhana Islam');await textInput('Google email address','farhana@example.com');await buttonText('Continue with demo Google account');await expectScreen('JoinProfile');
 assert.ok(host.textContent.includes('Google email verified'));assert.ok(!host.querySelector('input[aria-label="Password"]'));assert.equal(action('button:Create account').disabled,true);
 await textInput('Mobile number','01912345678');await React.act(async()=>host.querySelector('input[aria-label="Accept Rewards Terms and Privacy Policy"]').click());await click('button:Create account');await expectScreen('Home');assert.equal(saved().credentialsEmail,'farhana@example.com');assert.equal(saved().emailVerified,'yes');
 await mount('SignIn',true);await textInput('Email or mobile number','farhana@example.com');await textInput('Password','DemoPass123');await click('button:Sign in');assert.equal(current(),'SignIn');assert.ok(host.querySelector('[role=alert]'));
});
test('direct profile navigation cannot bypass verified email',async()=>{
 await mount('JoinProfile');await click('button:Create account');assert.equal(current(),'JoinProfile');assert.ok(host.textContent.includes('Verify your email before creating an account'));
});
test('registration rejects an existing email or contact number',async()=>{
 await mount('JoinMobile');await click('button:Send code');assert.equal(current(),'JoinMobile');assert.ok(host.textContent.includes('already has a local account'));
});

test('verification checklist follows document, confirmation and study-plan state',async()=>{
 await mount('VerificationChecklist');
 assert.ok(host.textContent.includes('4 of 5 done'));
 assert.equal(action('button:Submit for verification').getAttribute('aria-disabled'),'true');
 await click('button:Submit for verification');assert.equal(current(),'VerificationChecklist');
 await textInput('Intake','Jan 2028');await textInput('Yearly budget','৳18–22 lakh per year');
 assert.ok(host.textContent.includes('5 of 5 done'));
 await click('setting:leadConfirmed');assert.ok(host.textContent.includes('4 of 5 done'));
 await click('button:Submit for verification');assert.equal(current(),'VerificationChecklist');
 await click('setting:leadConfirmed');
 await click('preview-file:academic');assert.ok(host.querySelector('[role=dialog]'));await buttonText('Done');
 await click('button:Submit for verification');await expectScreen('VerificationReview');
 assert.equal(saved().verificationStatus,'review');
});

test('new referral intake, campaign, consent and validation work and persist',async()=>{
 await mount('AddReferral');
 await textInput('Friend’s full name','');await click('button:Continue');assert.equal(current(),'AddReferral');assert.ok(host.querySelector('[role=alert]'));
 await textInput('Friend’s full name','Farah Ahmed');await textInput('Mobile number','123');await click('button:Continue');assert.equal(current(),'AddReferral');
 await textInput('Mobile number','01812345678');await textInput('Campaign','January MBA · Westmoor');
 await buttonText('Jan 2028');assert.equal(saved().intake,'Jan 2028');
 await buttonText('Not sure');assert.equal(saved().intake,'Not sure');
 await buttonText('Sep 2027');assert.equal(saved().intake,'Sep 2027');
 await click('consent:friend');await click('button:Continue');assert.equal(current(),'AddReferral');assert.equal(action('consent:friend').getAttribute('aria-checked'),'false');
 await click('consent:friend');await mount('AddReferral',true);assert.equal(saved().campaign,'January MBA · Westmoor');assert.equal(saved().friendName,'Farah Ahmed');
 await click('button:Continue');await expectScreen('ReferralDocuments');
 await buttonText('Use sample document');await expectScreen('ReferralTestType');await click('test:IELTS');await expectScreen('ReferralDocuments');await click('button:Submit referral');await expectScreen('VerificationChecklist');
 const record=JSON.parse(saved().newReferrals)[0];assert.equal(record.name,'Farah Ahmed');assert.equal(record.course,'January MBA · Westmoor');assert.equal(record.intake,'Sep 2027');assert.equal(record.consentAccepted,true);
});

test('Home uses saved referrals for the overview and the recent-row destination',async()=>{
 await mount('AddReferral');await textInput('Friend’s full name','Maliha Akter');await textInput('Mobile number','01812345678');await click('button:Continue');await buttonText('Use sample document');await click('test:IELTS');await click('button:Submit referral');await expectScreen('VerificationChecklist');
 const record=JSON.parse(saved().newReferrals)[0];await go('Home');assert.ok(host.textContent.includes('Maliha Akter'));
 const homeTotal=host.querySelector('[data-name=Pipeline]');assert.ok(homeTotal.textContent.includes('8'));await click('referral:'+record.id);await expectScreen('ReferralDetail');assert.ok(host.textContent.includes('Maliha Akter'));
});
