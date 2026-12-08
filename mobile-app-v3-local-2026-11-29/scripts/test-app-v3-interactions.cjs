/* CommonJS loads the editable TypeScript screens directly into a simulated DOM. */
/* eslint-disable @typescript-eslint/no-require-imports */
const {test,before,after}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const Module=require('node:module');const ts=require('typescript');
const rootPath=path.resolve(__dirname,'..');const originalResolve=Module._resolveFilename;Module._resolveFilename=function(request,parent,...args){return originalResolve.call(this,request.startsWith('@/')?path.join(rootPath,'src',request.slice(2)):request,parent,...args);};
for(const extension of ['.ts','.tsx'])require.extensions[extension]=(module,filename)=>module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText,filename);
require.extensions['.css']=(module,filename)=>{module.exports={__esModule:true,default:new Proxy({},{get:(_,key)=>String(key)})};};
let win,React,createRoot,Workspace,root,host,clipboard='',opened=[];const originalLoad=Module._load;
Module._load=function(request,parent,...args){
 if(request==='@/context/AuthContext')return {useAuth:()=>({logout:()=>{}})};
 if(request==='./GoogleSignInDialog')return {__esModule:true,default:({intent,onAuthenticated})=>React.createElement('button',{'data-google-intent':intent,onClick:()=>onAuthenticated({role:'student',full_name:'Google Student',email:'google@example.com',phone:'+8801712345678',referral_code:'GOOGLE123',wallet_balance:450,total_earned:750})},'Complete verified Google sign-in')};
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
test('single-step referral saves immediately and document verification credits once',async()=>{
 await mount('AddReferral');await textInput('Full name','Rahim Islam');await textInput('Email address','rahim@example.com');await textInput('Phone number','01812345678');await click('consent:friend');await click('button:Submit referral');await expectScreen('Referrals');assert.equal(saved().available,'2100');const submitted=JSON.parse(saved().newReferrals)[0];await click('referral:'+submitted.id);await click('go:ReferralDocuments');await expectScreen('ReferralDocuments');await click('button:Submit referral');assert.ok(host.querySelector('[role=alert]'));
 await buttonText('Use sample document');await expectScreen('ReferralTestType');await click('test:IELTS');await expectScreen('ReferralDocuments');await click('button:Submit referral');await expectScreen('VerificationChecklist');await textInput('Yearly budget','৳18–22 lakh per year');await click('button:Submit for verification');await expectScreen('VerificationReview');await buttonText('Preview verified');await expectScreen('VerificationApproved');assert.equal(saved().available,'2400');await click('button:View wallet');await expectScreen('Wallet');await go('Referrals');assert.ok(host.textContent.includes('Rahim Islam'));const record=JSON.parse(saved().newReferrals)[0];await click('referral:'+record.id);await expectScreen('ReferralDetail');assert.ok(host.textContent.includes('Rahim Islam'));assert.equal(saved().available,'2400');
});
test('payout submission, cancellation, finance approval, and receipt viewing preserve the ledger',async()=>{
 await mount('Wallet');await click('button:Withdraw');await expectScreen('RequestPayout');await click('amount:1000');await click('method:Bank');await click('button:Continue');await expectScreen('ReviewPayout');await click('button:Send request');await expectScreen('FaceUnlock');await click('unlock');await expectScreen('PayoutReview');assert.equal(saved().available,'1100');assert.equal(saved().pending,'26600');await click('button:Cancel request');await buttonText('Cancel payout request');await expectScreen('Wallet');assert.equal(saved().available,'2100');assert.equal(saved().pending,'25600');
 await click('button:Withdraw');await expectScreen('RequestPayout');await click('amount:1500');await click('button:Continue');await expectScreen('ReviewPayout');await click('button:Send request');await expectScreen('FaceUnlock');await click('unlock');await expectScreen('PayoutReview');await buttonText('Preview paid');await expectScreen('PayoutPaid');assert.equal(saved().available,'600');assert.equal(saved().paid,'3000');assert.equal(saved().pending,'25600');
 await go('Notifications');await click('notification:৳1,500');await expectScreen('PayoutPaid');assert.equal(saved().available,'600');assert.equal(saved().paid,'3000');
});
test('search/filter states, clipboard, file removal, notifications, and support controls respond',async()=>{
 await mount('Campaigns');await click('search');await textInput('Search this screen','no such university');await buttonText('Done');assert.ok(host.textContent.includes('No results match'));
 await go('Home');await click('copy:referral');assert.equal(clipboard,'http://localhost:3000/r/NUSR814');await click('qr:referral');assert.ok(host.querySelector('[role=dialog] img'));await buttonText('Done');await go('Notifications');await click('read-notifications');assert.equal(saved().notificationsRead,'yes');await go('Profile');await click('support:help');await textInput('Subject','Testing help');await textInput('Message','Please explain this local demo.');await buttonText('Save support request');assert.equal(JSON.parse(saved().supportRequests).length,1);
});
test('document slots accept local files, preview them, and remove them without uploading',async()=>{
 await mount('ReferralDocuments');await click('remove-file:auto');assert.equal(saved().ssc,'');await click('preview-file:ssc');const input=host.querySelector('input[type=file]');const transfer=new win.DataTransfer();transfer.items.add(new win.File(['local preview'],'ssc-photo.png',{type:'image/png'}));await React.act(async()=>{Object.defineProperty(input,'files',{configurable:true,value:transfer.files});input.dispatchEvent(new win.Event('change',{bubbles:true}));});await flush();assert.equal(saved().ssc,'ssc-photo.png');await click('preview-file:ssc');assert.ok(host.querySelector('[role=dialog] img[src^="blob:"]'));await buttonText('Done');await click('remove-file:auto');assert.equal(saved().ssc,'');
});
test('reminders and advisor messages save locally and WhatsApp opens a composer without sending',async()=>{
 await mount('Referrals');await click('button:Remind');await textInput('Message','Please send the outstanding certificate.');await buttonText('Open WhatsApp');assert.ok(opened.at(-1)[0].startsWith('https://wa.me/?text='));await buttonText('Save reminder');assert.equal(JSON.parse(saved().messages)[0].text,'Please send the outstanding certificate.');await click('referral:Tasnia Rahman');await expectScreen('ReferralDetail');assert.ok(host.textContent.includes('Tasnia Rahman'));await click('advisor');await textInput('Message','Can you explain the offer?');await buttonText('Save message');assert.equal(JSON.parse(saved().messages).length,2);assert.ok(host.querySelector('[role=dialog]').textContent.includes('Can you explain the offer?'));
});
test('email password reset verifies the registered email and signs in with the new hashed credential',async()=>{
 await mount('SignIn');await textInput('Password','wrong');await click('button:Sign in');assert.ok(host.querySelector('[role=alert]'));await buttonText('Forgot?');await expectScreen('JoinMobile');
 await textInput('Email address','nusrat.jahan@du.ac.bd');await click('button:Send code');await expectScreen('JoinCode');await textInput('Verification digit 1','123456');await click('button:Verify');
 await textInput('New password','NewLocalPass123');await textInput('Confirm new password','NewLocalPass123');await buttonText('Save password');await expectScreen('Home');
 assert.equal(saved().resetPassword,undefined);assert.ok(saved().passwordHash);assert.equal(saved().credentialsPassword,undefined);
 await mount('SignIn',true);await textInput('Password','NewLocalPass123');await click('button:Sign in');await expectScreen('FaceUnlock');await click('unlock');await expectScreen('Home');
});

test('the combined feed has no campaign tabs and shares the selected event',async()=>{
 await mount('Campaigns');assert.ok(host.textContent.includes('Events & News'));
 assert.equal(host.querySelector('[aria-label="Content type"]'),null);
 assert.ok(!host.textContent.includes('WESTMOOR'));
 await React.act(async()=>host.querySelector('[data-event-card="expo-2026"] button').click());
 await expectScreen('CampaignDetail');assert.ok(host.textContent.includes('Multi Destination Education Expo'));
 await click('button:Share details');await expectScreen('ShareSheet');await click('button:Copy');
 assert.equal(clipboard,'https://bheuni.io/event-details/bhe-uni-multi-destination-education-expo-2026');
 await textInput('Share message','A local edited event message.');await click('share:More');assert.ok(clipboard.includes('A local edited event message.'));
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

test('single-step referral validates required contact fields and preserves optional course and consent',async()=>{
 await mount('AddReferral');assert.equal(action('button:Submit referral').disabled,true);
 assert.equal(host.querySelector('input[type="checkbox"]').checked,false);
 await textInput('Full name','Farah Ahmed');await textInput('Email address','invalid');await textInput('Phone number','01812345678');await click('consent:friend');
 assert.equal(action('button:Submit referral').disabled,true);
 await textInput('Email address','farah@example.com');await textInput('Phone number','123');assert.equal(action('button:Submit referral').disabled,true);
 await textInput('Phone number','+8801812345678');await textInput('Course / education interest','BSc Computer Science');assert.equal(action('button:Submit referral').disabled,false);
 await click('consent:friend');assert.equal(action('button:Submit referral').disabled,true);await click('consent:friend');
 await mount('AddReferral',true);assert.equal(saved().friendCourse,'BSc Computer Science');
 await click('button:Submit referral');await expectScreen('Referrals');
 const record=JSON.parse(saved().newReferrals)[0];assert.equal(record.name,'Farah Ahmed');assert.equal(record.email,'farah@example.com');assert.equal(record.mobile,'+8801812345678');assert.equal(record.course,'BSc Computer Science');assert.equal(record.consentAccepted,true);assert.equal(saved().available,'2100');
});

test('Home uses saved referrals for the overview and the recent-row destination',async()=>{
 await mount('AddReferral');await textInput('Full name','Maliha Akter');await textInput('Email address','maliha@example.com');await textInput('Phone number','01812345678');await click('consent:friend');await click('button:Submit referral');await expectScreen('Referrals');
 const record=JSON.parse(saved().newReferrals)[0];await go('Home');assert.ok(host.textContent.includes('Maliha Akter'));
 const homeTotal=host.querySelector('[data-name=Pipeline]');assert.ok(homeTotal.textContent.includes('8'));await click('referral:'+record.id);await expectScreen('ReferralDetail');assert.ok(host.textContent.includes('Maliha Akter'));
});


test('event attendance rewards stay private while event and news sharing use public details',async()=>{
 await mount('Campaigns');

 await React.act(async()=>host.querySelector('[data-event-card="expo-2026"] button').click());
 assert.ok(host.textContent.includes('24 / 30 verified attendees'));
 assert.ok(host.textContent.includes('৳4,000'));
 await click('copy:message');
 assert.ok(clipboard.includes('education expo'));
 assert.ok(!/৳|reward|verified attendee|target/i.test(clipboard));
 await click('button:Share details');await expectScreen('ShareSheet');
 await click('button:Copy');assert.ok(clipboard.endsWith('/bhe-uni-multi-destination-education-expo-2026'));
 await click('share:More');assert.ok(clipboard.includes('10 October 2026'));
 assert.ok(!/৳|reward|verified attendee|target/i.test(clipboard));
 await mount('Campaigns');
 await React.act(async()=>{host.querySelector('[data-event-card="webinar-open-day-2026"] button').click();});
 await expectScreen('CampaignDetail');
 assert.ok(host.textContent.includes('15 November 2026'));
 assert.ok(host.textContent.includes('21 November 2026'));
 assert.ok(host.textContent.includes('Facebook Live'));
 assert.ok(host.textContent.includes('Past event'));
 await click('copy:message');assert.ok(clipboard.includes('15 November'));
 assert.ok(clipboard.includes('21 November'));
 assert.ok(clipboard.includes('bhe-uni-s-live-webinar-and-application-open-day'));
 assert.ok(!/৳|reward|verified attendee|target/i.test(clipboard));
 await mount('Campaigns');await React.act(async()=>host.querySelector('[data-event-card="award-2023"] button').click());
 assert.equal(host.querySelector('[aria-label="Private ambassador rewards"]'),null);
 await click('copy:message');assert.ok(clipboard.includes('Diversity Award'));
 assert.ok(!/৳|reward/i.test(clipboard));
});


test('all 18 published events open their own details and share the matching public URL',async()=>{
 const archive=require('../src/app/app-v3/event-archive.json');
 assert.equal(archive.length,18);assert.equal(new Set(archive.map(event=>event.url)).size,18);
 for(const event of archive){
  await mount('Campaigns');
  assert.equal(host.querySelectorAll('[data-event-card]').length,18);
  await React.act(async()=>host.querySelector(`[data-event-card="${event.id}"] button`).click());
  await expectScreen('CampaignDetail');
  assert.equal(host.querySelector('.opportunity-body h1').textContent,event.title);
  assert.ok(host.textContent.includes(event.date));
  await click('copy:message');assert.ok(clipboard.endsWith(event.url));
  assert.ok(!/৳|ambassador|reward|verified attendee|target/i.test(clipboard));
  assert.ok(require('fs').existsSync(require('path').join(__dirname,'../public',event.image)));
 }
});


test('Events & News filters show only matching updates and an honest upcoming empty state',async()=>{
 await mount('Campaigns');
 const filters=()=>host.querySelector('[aria-label="Events and news filters"]');
 const choose=async label=>React.act(async()=>[...filters().querySelectorAll('button')].find(button=>button.textContent===label).click());
 const cards=()=>[...host.querySelectorAll('[data-event-card]')];
 assert.equal(cards().length,18);
 await choose('Expo');assert.ok(cards().length>0);assert.ok(cards().every(card=>/expo|fair/i.test(card.querySelector('h2').textContent)));
 await choose('Events');assert.ok(cards().length>0);assert.ok(cards().every(card=>!(/expo|fair/i.test(card.querySelector('h2').textContent))));assert.ok(cards().every(card=>card.textContent.includes('PAST EVENT')));
 await choose('Upcoming');assert.equal(cards().length,0);assert.ok(host.textContent.includes('No upcoming events yet'));
 await buttonText('View all updates');assert.equal(cards().length,18);assert.equal(filters().querySelector('[aria-pressed="true"]').textContent,'All');
});


test('copy controls show shared success for 20 seconds, restart on repeat, and avoid false success',async()=>{
 const originalTimer=win.setTimeout.bind(win),originalClear=win.clearTimeout.bind(win),originalWrite=win.navigator.clipboard.writeText;
 const timers=[],cleared=[];
 win.setTimeout=(callback,delay,...args)=>{const handle=originalTimer(callback,delay,...args);if(delay===20000)timers.push({callback,handle});return handle;};
 win.clearTimeout=handle=>{cleared.push(handle);originalClear(handle);};
 try{
  for(const [screen,actionName,kind] of [['Home','copy:referral','referral'],['CampaignDetail','copy:message','message'],['ShareSheet','button:Copy','event'],['PayoutPaid','copy:transaction','transaction']]){
   await mount(screen);await click(actionName);
   const feedback=()=>host.querySelector(`[data-copy-kind="${kind}"]`);
   assert.equal(feedback().dataset.copied,'true');assert.ok(feedback().textContent.includes('Copied'));assert.ok(feedback().querySelector('svg'));
   const first=timers.at(-1);assert.ok(first);
   await click(actionName);assert.ok(cleared.includes(first.handle));assert.notEqual(timers.at(-1).handle,first.handle);
   assert.equal(feedback().dataset.copied,'true');
   const latest=timers.at(-1);originalClear(latest.handle);await React.act(async()=>latest.callback());
   assert.equal(feedback().dataset.copied,'false');assert.ok(!feedback().textContent.includes('Copied'));
  }
  await mount('ShareSheet');win.navigator.clipboard.writeText=async()=>{throw new Error('Clipboard unavailable');};
  await click('button:Copy');assert.equal(host.querySelector('[data-copy-kind="event"]').dataset.copied,'false');assert.ok(host.textContent.includes('Select and copy'));
 }finally{win.setTimeout=originalTimer;win.clearTimeout=originalClear;win.navigator.clipboard.writeText=originalWrite;timers.forEach(timer=>originalClear(timer.handle));}
});


test('every mobile screen uses one fixed home indicator outside the scrolling viewport',async()=>{
 const catalog=require('../src/app/app-v3/catalog.json');
 for(const screen of catalog.filter(screen=>screen.width<600)){
  await mount(screen.component);
  const indicators=host.querySelectorAll('[data-system-home-indicator]');assert.equal(indicators.length,1,screen.component);
  assert.equal(host.querySelector('.viewport').contains(indicators[0]),false,screen.component);
  assert.ok(parseFloat(indicators[0].style.width)>0);assert.ok(parseFloat(indicators[0].style.height)>0);
  assert.equal(indicators[0].getAttribute('aria-hidden'),'true');
 }
});


test('referral form stores the chosen counsellor, permits optional course omission, and cancel creates no record',async()=>{
 const originalFetch=globalThis.fetch;
 globalThis.fetch=async()=>({ok:true,json:async()=>[{id:'advisor-1',name:'BHE Advisor'}]});
 try{
  await mount('AddReferral');await textInput('Full name','Nusrat Friend');await textInput('Email address','friend@example.com');await textInput('Phone number','01712345678');await textInput('Counsellor','advisor-1');await click('consent:friend');
  await click('button:Submit referral');await expectScreen('Referrals');
  const record=JSON.parse(saved().newReferrals)[0];assert.equal(record.counsellorId,'advisor-1');assert.equal(record.counsellorName,'BHE Advisor');assert.equal(record.course,'Study abroad guidance');
  await mount('AddReferral');await textInput('Full name','Cancel This');await buttonText('Cancel');await expectScreen('Referrals');assert.equal(JSON.parse(saved().newReferrals||'[]').length,0);
 }finally{globalThis.fetch=originalFetch;}
});


test('referral phone uses a fixed Bangladesh prefix and groups local or pasted international numbers',async()=>{
 await mount('AddReferral');
 const input=()=>host.querySelector('input[aria-label="Phone number"]');
 assert.equal(host.querySelector('#referral-phone-prefix').textContent,'+880');assert.equal(input().placeholder,'1712 345 678');
 for(const value of ['01712345678','1712345678','+8801712345678']){await textInput('Phone number',value);assert.equal(input().value,'1712 345 678');assert.equal(saved().friendMobile,'+8801712345678');}
 await textInput('Phone number','');assert.equal(input().value,'');assert.equal(saved().friendMobile,'');assert.equal(action('button:Submit referral').disabled,true);
});


test('referral detail separates profile and actions and shows only recorded earned rewards',async()=>{
 await mount('Referrals');
 const record={id:'local-detail-check',name:'Tanvir Ahmed Chowdhury',mobile:'+8801712345678',email:'tanvir@example.com',course:'BSc Computer Science and Artificial Intelligence',stage:'Enquired',needs:'Advisor verification',createdAt:'2026-12-02T06:00:00Z'};
 const state={...saved(),newReferrals:JSON.stringify([record]),selectedReferral:record.id,selectedName:record.name,selectedStage:record.stage,selectedNeeds:record.needs,creditedReferrals:'[]'};
 win.localStorage.setItem('varsity-app-v3-local-demo',JSON.stringify(state));await mount('ReferralDetail',true);
 assert.equal(host.querySelector('.referral-identity h2').textContent,record.name);
 assert.ok(host.querySelector('.referral-identity').textContent.includes(record.course));
 assert.equal(host.querySelector('.referral-stage-tracker [aria-current="step"]').textContent,'Enquired');
 assert.equal(host.querySelector('.referral-reward-earned strong').textContent,'৳0');
 assert.equal(action('go:ReferralDocuments').closest('.referral-identity'),null);
 assert.ok(host.textContent.includes('2 Dec 2026'));assert.ok(!host.textContent.includes('25,300'));assert.ok(!host.textContent.includes(record.email));
 win.localStorage.setItem('varsity-app-v3-local-demo',JSON.stringify({...state,selectedStage:'Potential',selectedNeeds:'',creditedReferrals:JSON.stringify([record.id])}));
 await mount('ReferralDetail',true);assert.equal(host.querySelector('.referral-reward-earned strong').textContent,'৳300');assert.equal(host.querySelector('.referral-stage-tracker [aria-current="step"]').textContent,'Potential');assert.ok(host.textContent.includes('No outstanding requests'));assert.equal(action('button:Remind on WhatsApp').disabled,true);
});


test('onboarding has no copy control and both home indicators contrast with the light footer',async()=>{
 for(const screen of ['OnboardingLink','OnboardingRewards']){
  await mount(screen);assert.equal(action('copy:referral'),undefined);
  assert.equal(host.querySelector('[data-system-home-indicator]').style.backgroundColor,'#1a1832');
 }
});
test('payout account drafts survive method switches and saved numbers appear in confirmation',async()=>{
 await mount('PayoutAccount');await textInput('Account number','123456789012');
 await click('account-type:bKash');await textInput('bKash mobile number','01812345678');
 await click('account-type:Bank account');assert.equal(host.querySelector('[data-flow-input="account_number"]').value,'123456789012');
 await click('account-type:bKash');assert.equal(host.querySelector('[data-flow-input="account_number"]').value,'1812 345 678');
 await click('button:Save account');await expectScreen('RequestPayout');assert.ok(host.textContent.includes('+880 1812 345 678'));
 await click('amount:1000');await click('button:Continue');await expectScreen('ReviewPayout');assert.ok(host.textContent.includes('+880 1812 345 678'));assert.equal(saved().bkashNumber,'01812345678');
});
test('manual payout amounts clear the All preset and the review follows the edited draft',async()=>{
 await mount('RequestPayout');await click('amount:all');assert.equal(action('amount:all').dataset.selected,'true');
 await textInput('Payout amount','1,000');assert.equal(saved().amountPreset,'');assert.equal(action('amount:all').dataset.selected,'false');
 await click('button:Continue');await expectScreen('ReviewPayout');assert.ok(host.querySelector('[data-ui-type="amount"]').textContent.includes('1,000'));
});
test('notification categories match their rows and hide empty date groups',async()=>{
 await mount('Notifications');await click('filter:Campaigns');
 const visible=[...host.querySelectorAll('[data-name^="Notif · "]')].filter(row=>!row.hidden);
 assert.equal(visible.length,1);assert.equal(visible[0].dataset.category,'campaigns');assert.equal(host.querySelector('[data-name="Today"]').hidden,true);
 await click('filter:Referrals');assert.equal([...host.querySelectorAll('[data-name^="Notif · "]')].filter(row=>!row.hidden).length,4);
 await click('filter:All');assert.equal(host.querySelector('[data-name="Today"]').hidden,false);
 await click('read-notifications');await go('Home');await click('go:Notifications');assert.equal(saved().notificationsRead,'yes');
});


test('switching payout drafts without saving does not replace saved account numbers',async()=>{
 await mount('PayoutAccount');await click('account-type:bKash');await textInput('bKash mobile number','01812345678');await click('button:Save account');
 await click('go:PayoutAccount');await textInput('bKash mobile number','01912345678');await click('account-type:Bank account');
 assert.equal(saved().bkashNumber,'01812345678');await go('RequestPayout');assert.ok(host.textContent.includes('+880 1812 345 678'));assert.ok(!host.textContent.includes('+880 1912 345 678'));
});
test('notification milestones open the matching referral or profile',async()=>{
 await mount('Notifications');await click('notification:+৳500');await expectScreen('ReferralDetail');assert.equal(saved().selectedReferral,'sadia');
 await go('Notifications');await click('notification:9 more');await expectScreen('Profile');
});


test('saved verification updates appear in referral rows, filters, and profile totals',async()=>{
 await mount('Referrals');const {updateLedger,snapshot}=require('../src/app/app-v3/demo-model.ts');
 win.localStorage.setItem('varsity-app-v3-local-demo',snapshot(updateLedger({...saved(),selectedReferral:'arif'},'verify')));
 await mount('Referrals',true);const row=host.querySelector('[data-name="Row / Arif Hossain"]');
 assert.equal(row.dataset.stage,'Potential');assert.equal(row.dataset.needs,'');assert.ok(!row.textContent.includes('Add documents'));
 await click('filter:Needs you');assert.equal(row.hidden,true);
 await go('Profile');assert.equal(host.querySelector('[data-node-id="185:1037"]').textContent.trim(),'7');assert.ok(host.querySelector('[data-node-id="185:1041"]').textContent.includes('3,900'));
});
test('historical payout reference copy stays independent from the latest payment',async()=>{
 await mount('PayoutPaid');win.localStorage.setItem('varsity-app-v3-local-demo',JSON.stringify({...saved(),receiptMode:'historical',paymentReference:'LATEST-REFERENCE',payoutId:'REQ-10600',requestAmount:'2000',requestMethod:'Bank'}));
 await mount('PayoutPaid',true);await click('copy:transaction');assert.equal(clipboard,'9KX4A2B7QH');
 assert.ok(host.textContent.includes('1,500'));assert.ok(!host.querySelector('[data-flow-screen]').textContent.includes('REQ-10600'));
});


test('signup, profile, and bKash use one grouped number format with one country prefix',async()=>{
 for(const screen of ['JoinMobile','JoinProfile']){
  await mount(screen);
  for(const value of ['01712345678','1712345678','+8801712345678','+880 1712 345 678','008801712345678']){
   const input=await textInput('Mobile number',value);assert.equal(input.value,'1712 345 678');assert.equal(saved().mobile,'+8801712345678');
   assert.equal(input.parentElement.textContent.trim(),'+880');
  }
  await textInput('Mobile number','');assert.equal(saved().mobile,'');
 }
 await mount('PayoutAccount');await click('account-type:bKash');
 for(const value of ['01712345678','+8801712345678','+880 1712 345 678']){
  const input=await textInput('bKash mobile number',value);assert.equal(input.value,'1712 345 678');assert.equal(saved().account_number,'01712345678');assert.equal(input.parentElement.textContent.trim(),'+880');
 }
});

 test('manual payout keeps its details through review, submission and cancellation',async()=>{
 await mount('RequestPayout');
 await React.act(async()=>host.querySelector('button[aria-pressed]').click());await flush();
 await click('button:Continue');await expectScreen('RequestPayout');
 assert.match(host.querySelector('[role=alert]').textContent,/payment method, recipient name/);
 await textInput('Manual payment method','Nagad');await textInput('Manual recipient name','Nusrat Jahan');await textInput('Manual payment details','01712345678');
 await click('button:Continue');await expectScreen('ReviewPayout');
 assert.match(host.querySelector('[aria-label="Manual payout details"]').textContent,/Nagad/);
 await click('button:Send request');await expectScreen('PayoutReview');
 assert.equal(saved().paymentReference,'');assert.equal(saved().receipt,'');assert.equal(saved().requestMethod,'Manual');assert.equal(saved().requestManualDetails,'01712345678');assert.equal(saved().available,'100');
 assert.match(host.querySelector('[aria-label="Manual payout details"]').textContent,/Nagad/);
 await click('button:Cancel request');await buttonText('Cancel payout request');await expectScreen('Wallet');assert.equal(saved().available,'2100');
 });

test('Profile shows four milestone cards and next-tier progress',async()=>{
 await mount('Profile');
 const list=host.querySelector('[aria-label="All ambassador tiers"]');assert.ok(list);assert.equal(list.querySelectorAll('article').length,4);
 assert.equal(list.querySelector('[data-tier=standard]'),null);
 const progress=list.querySelector('[role=progressbar]');assert.match(progress.getAttribute('aria-label'),/Bronze/);assert.match(progress.getAttribute('aria-valuetext'),/6 of 10/);
 assert.match(list.querySelector('[data-tier=platinum]').textContent,/BDT 25,000/);
});

test('Join the community opens registration after a failed sign-in without validating sign-in again',async()=>{
 await mount('Splash');await go('SignIn');
 await textInput('Email or mobile number','new@example.com');await textInput('Password','WrongPass123');
 await click('button:Sign in');await expectScreen('SignIn');assert.ok(host.querySelector('[role=alert]'));
 await buttonText('Join the community');await expectScreen('JoinMobile');
 assert.equal(saved().authIntent,undefined);assert.equal(saved().email,'');assert.equal(saved().mobile,'');assert.equal(saved().terms,'no');
 assert.equal(host.querySelector('[role=alert]'),null);assert.ok(host.querySelector('[aria-label="Email address"]'));
});

test('duplicate registration offers sign-in and password recovery without creating another account',async()=>{
 await mount('Splash');await go('SignIn');await buttonText('Join the community');await expectScreen('JoinMobile');
 const email=saved().credentialsEmail;
 await textInput('Email address',email);await textInput('Mobile number','01812345678');await click('button:Send code');
 assert.ok(host.querySelector('[aria-label="You already have an account"]'));
 await buttonText('Sign in to my account');await expectScreen('SignIn');assert.equal(host.querySelector('[aria-label="Email or mobile number"]').value,email);
 await buttonText('Join the community');await textInput('Email address',email);await textInput('Mobile number','01812345678');await click('button:Send code');
 await buttonText('Reset my password');await expectScreen('JoinMobile');assert.match(host.textContent,/Forgot your password/);assert.equal(host.querySelector('[aria-label="Email address"]').value,email);
});

test('Google sign-in and signup finish on mobile Home with verified profile',async()=>{
 for(const [screen,intent] of [['SignIn','signin'],['JoinMobile','signup']]){
  await mount();await go(screen);await buttonText('Continue with Google');
  assert.equal(host.querySelector('[data-google-intent]').dataset.googleIntent,intent);
  await buttonText('Complete verified Google sign-in');await expectScreen('Home');
  assert.equal(win.location.pathname,'/app-v3');assert.equal(saved().profileName,'Google Student');
  assert.equal(saved().email,'google@example.com');assert.equal(saved().authenticated,'yes');
  assert.equal(saved().available,'450');
 }
});

 test('manual payout account saves from the third method and appears in account choices',async()=>{
 await mount('Splash');await go('PayoutAccount');
 assert.equal(host.querySelectorAll('[aria-label="Payout account method"] button').length,3);
 await click('account-type:Manual');await click('button:Save account');await expectScreen('PayoutAccount');
 await textInput('Manual account holder name','Sadia Jahan');await textInput('Manual payment method','Rocket');await textInput('Manual payment details','01812345678');
 await click('button:Save account');await expectScreen('RequestPayout');assert.equal(saved().method,'Manual');assert.equal(saved().manualAccountSaved,'yes');assert.equal(saved().manualProvider,'Rocket');
 await go('Profile');await click('account-list');const manual=[...host.querySelectorAll('[role=dialog] button')].find(button=>button.textContent.includes('Rocket'));assert.ok(manual);await React.act(async()=>manual.click());await expectScreen('PayoutAccount');assert.equal(host.querySelector('[aria-label="Manual payment method"]').value,'Rocket');
 });
