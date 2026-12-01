const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const script=fs.readFileSync(path.join(root,'app.js'),'utf8');
async function mount({status=200,throwLookup=false}={}){
 const {Window}=await import('happy-dom');
 const win=new Window({url:'http://localhost:3002/r/NUSR957',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
 win.document.write(html);win.REFERRAL_CONFIG={apiUrl:'http://localhost:8000',portalUrl:'http://localhost:3001'};win.AbortSignal=globalThis.AbortSignal;
 const posts=[];let answer=async()=>({ok:true,status:201});
 win.fetch=async(url,options={})=>{if(options.method==='POST'){posts.push({url,body:JSON.parse(options.body)});return answer();}if(throwLookup)throw new TypeError('offline');return {ok:status===200,status,json:async()=>({valid:true,referrer_name:'Sample Ambassador',counsellor_id:'advisor-1',counsellor_name:'Sample Advisor'})};};
 win.eval(script);await win.referralReady;
 const $=id=>win.document.getElementById(id);
 function input(id,value){$(id).value=value;$(id).dispatchEvent(new win.Event('input',{bubbles:true}));}
 function contact(){input('referral-name','Test Student');input('referral-email','student@example.com');input('referral-phone','01712345678');}
 function agree(){$('referral-consent').checked=true;$('referral-consent').dispatchEvent(new win.Event('change',{bubbles:true}));}
 async function submit(){$('referral-form').dispatchEvent(new win.Event('submit',{bubbles:true,cancelable:true}));await new Promise(resolve=>setImmediate(resolve));}
 return {win,$,input,contact,agree,submit,posts,setAnswer:value=>{answer=value},close:()=>win.happyDOM.abort()};
}
test('HTML page resolves the referral and labels all enquiry fields',async()=>{const t=await mount();try{assert.equal(t.$('referrer-name').textContent,'Sample Ambassador');assert.equal(t.$('referral-form').hidden,false);assert.equal(t.$('submit-button').disabled,true);for(const input of t.win.document.querySelectorAll('input:not([type=checkbox]),select'))assert.ok(t.win.document.querySelector(`label[for="${input.id}"]`));t.contact();assert.equal(t.$('submit-button').disabled,true);t.agree();assert.equal(t.$('submit-button').disabled,false);}finally{await t.close();}});
test('contact, optional answers, +880 phone, consent and counsellor attribution reach the API',async()=>{const t=await mount();try{t.contact();t.input('referral-last_qualification','HSC / A Level');t.input('referral-english_test_status','IELTS');t.input('referral-preferred_country','Canada');t.input('referral-course_interested','Computing');t.agree();await t.submit();assert.equal(t.posts.length,1);assert.ok(t.posts[0].url.endsWith('/public/referral/NUSR957/capture'));assert.deepEqual(t.posts[0].body,{student_market:'bangladesh',lead_name:'Test Student',lead_email:'student@example.com',lead_phone:'+8801712345678',last_qualification:'HSC / A Level',english_test_status:'IELTS',preferred_country:'Canada',course_interested:'Computing',counsellor_id:'advisor-1',counsellor_name:'Sample Advisor',lead_consent:true});assert.equal(t.$('success-state').hidden,false);assert.equal(t.$('referral-form').hidden,true);assert.equal(t.$('success-name').textContent,'Test');}finally{await t.close();}});
test('Bangladesh phone formatting and validation work for pasted international numbers',async()=>{const t=await mount();try{t.contact();t.agree();t.input('referral-phone','123');assert.equal(t.$('submit-button').disabled,true);await t.submit();assert.equal(t.posts.length,0);t.input('referral-phone','+880 1712 345678');assert.equal(t.$('referral-phone').value,'1712 345 678');assert.equal(t.$('submit-button').disabled,false);}finally{await t.close();}});
test('optional fields can be omitted and an API error retains details for retry',async()=>{const t=await mount();try{t.contact();t.agree();t.setAnswer(async()=>({ok:false,json:async()=>({detail:'Please try again shortly.'})}));await t.submit();assert.equal(t.$('form-error').hidden,false);assert.match(t.$('form-error').textContent,/Please try again/);assert.equal(t.$('referral-name').value,'Test Student');t.setAnswer(async()=>({ok:true}));await t.submit();assert.equal(t.$('success-state').hidden,false);assert.equal(t.posts[1].body.course_interested,'');}finally{await t.close();}});
test('duplicate submissions are blocked while pending',async()=>{const t=await mount();try{t.contact();t.agree();let finish;t.setAnswer(()=>new Promise(resolve=>{finish=resolve}));await t.submit();await t.submit();assert.equal(t.posts.length,1);assert.equal(t.$('submit-button').disabled,true);finish({ok:true});await new Promise(resolve=>setImmediate(resolve));assert.equal(t.$('success-state').hidden,false);}finally{await t.close();}});
test('invalid links and API outages do not enable the form',async()=>{for(const config of [{status:404},{throwLookup:true}]){const t=await mount(config);try{assert.equal(t.$('referral-form').hidden,true);assert.equal(t.$('invitation-error').hidden,false);assert.equal(t.$('retry-invitation').hidden,config.status===404);assert.equal(t.posts.length,0);}finally{await t.close();}}});

