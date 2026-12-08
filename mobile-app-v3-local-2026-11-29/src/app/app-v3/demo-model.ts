export type DemoData = Record<string,string>;
export type ReferralRecord = {id:string;name:string;mobile:string;email?:string;counsellorId?:string;counsellorName?:string;intake?:string;consentAccepted?:boolean;course:string;stage:string;needs:string;createdAt:string};
export const seedReferrals:ReferralRecord[]=[
 {id:"rafiul",name:"Rafiul Islam",mobile:"",course:"MSc Data Science · Northbridge",stage:"Applied",needs:"IELTS certificate",createdAt:"2026-11-22"},
 {id:"tasnia",name:"Tasnia Rahman",mobile:"",course:"MSc Finance · Northbridge",stage:"Offer",needs:"",createdAt:"2026-11-22"},
 {id:"mehedi",name:"Mehedi Hasan",mobile:"",course:"BSc Computer Science · Mapleton",stage:"Applied",needs:"",createdAt:"2026-11-22"},
 {id:"sadia",name:"Sadia Akter",mobile:"",course:"January MBA · Westmoor",stage:"Potential",needs:"",createdAt:"2026-11-22"},
 {id:"farhan",name:"Farhan Kabir",mobile:"",course:"MA Economics · Northbridge",stage:"Potential",needs:"",createdAt:"2026-11-22"},
 {id:"arif",name:"Arif Hossain",mobile:"1819224466",course:"Engineering 2027 · Riverside Tech",stage:"Enquired",needs:"Academic documents",createdAt:"2026-11-22"},
 {id:"nabila",name:"Nabila Chowdhury",mobile:"",course:"MSc Finance · Northbridge",stage:"Enrolled",needs:"Verifying enrolment",createdAt:"2026-09-01"},
];
export function parseRecords(data:DemoData):ReferralRecord[]{try{const value=JSON.parse(data.newReferrals??"[]");return Array.isArray(value)?value.filter(record=>record&&typeof record.id==="string"&&typeof record.name==="string"&&typeof record.stage==="string"):[];}catch{return [];}}
export function allReferrals(data:DemoData){
 let updates:Record<string,Partial<ReferralRecord>>={};try{const parsed=JSON.parse(data.referralUpdates||"{}");if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed))updates=parsed;}catch{}
 return [...parseRecords(data),...seedReferrals].map(record=>({...record,...updates[record.id],id:record.id}));
}
function updateReferral(data:DemoData,id:string,patch:Partial<ReferralRecord>){
 let updates:Record<string,Partial<ReferralRecord>>={};try{const parsed=JSON.parse(data.referralUpdates||"{}");if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed))updates=parsed;}catch{}
 return JSON.stringify({...updates,[id]:{...updates[id],...patch}});
}
export function payoutDetails(data:DemoData){
 const summary=data.activeScreen==="ReviewPayout"||data.activeScreen==="RequestPayout";
 const historical=data.receiptMode==="historical"&&!summary;
 return {amount:historical?1500:Number(summary?data.amount||2000:data.requestAmount||data.amount||2000),method:historical?"bKash":summary?(data.method||"bKash"):(data.requestMethod||data.method||"bKash"),id:historical?"REQ-10582":summary?`REQ-${Number(data.requestSequence||10581)+1}`:data.payoutId||"REQ-10582",reference:historical?"9KX4A2B7QH":data.paymentReference||"9KX4A2B7QH"};
}
export function selectReferral(data:DemoData,nameOrId:string):DemoData {const record=allReferrals(data).find(record=>record.id===nameOrId||record.name===nameOrId)??seedReferrals[0];return {...data,selectedReferral:record.id,selectedName:record.name,selectedCourse:record.course,selectedStage:record.stage,selectedNeeds:record.needs};}
export function addReferral(data:DemoData,now=new Date()):DemoData {const records=parseRecords(data);const id=`local-${now.getTime()}-${records.length}`;const record:ReferralRecord={id,name:data.friendName.trim(),mobile:data.friendMobile,email:data.friendEmail?.trim(),counsellorId:data.referralCounsellorId||undefined,counsellorName:data.referralCounsellorName||undefined,consentAccepted:data.consent==="yes",course:data.friendCourse?.trim()||"Study abroad guidance",stage:"Enquired",needs:"Advisor verification",createdAt:now.toISOString()};return selectReferral({...data,newReferrals:JSON.stringify([...records,record]),lastSubmittedReferral:id},id);}
export const balances=(data:DemoData)=>({available:Number(data.available??2100),pending:Number(data.pending??25600),paid:Number(data.paid??1500)});
export function validateAmount(data:DemoData){const amount=Number(data.amount);if(!Number.isFinite(amount)||!Number.isInteger(amount)||amount<1000)return "Enter a payout amount of at least ৳1,000.";if(amount>balances(data).available)return "The amount exceeds your available balance.";if(data.method==="Manual"&&(!data.manualProvider?.trim()||!data.manualRecipient?.trim()||!data.manualDetails?.trim()))return "Add the payment method, recipient name and payment details for your manual payout.";if(["review","approved"].includes(data.payoutStatus))return "Your existing request is still being reviewed. Open that request or cancel it first.";return "";}
export type LedgerAction="request"|"approve"|"paid"|"decline"|"cancel"|"verify"|"reject-lead";
export function updateLedger(data:DemoData,action:LedgerAction):DemoData {
 const values=balances(data);const held=Number(data.heldAmount||0);let next={...data};
 if(action==="request") {const error=validateAmount(data);if(error)throw new Error(error);const amount=Number(data.amount);next={...next,available:String(values.available-amount),pending:String(values.pending+amount),requestAmount:String(amount),heldAmount:String(amount),payoutStatus:"review",requestSequence:String(Number(data.requestSequence||10581)+1),payoutId:`REQ-${Number(data.requestSequence||10581)+1}`,...(data.method==="Manual"?{paymentReference:"",receipt:""}:{}),requestMethod:data.method||"bKash",requestManualProvider:data.manualProvider?.trim()||"",requestManualRecipient:data.manualRecipient?.trim()||"",requestManualDetails:data.manualDetails?.trim()||"",approvedAt:"",paidAt:"",declinedAt:"",requestCreatedAt:new Date().toISOString(),receiptMode:"current"};}
 if(action==="approve"&&["review","approved"].includes(data.payoutStatus))next={...next,payoutStatus:"approved",approvedAt:data.approvedAt||new Date().toISOString()};
 if(action==="paid"&&held>0&&["review","approved"].includes(data.payoutStatus))next={...next,pending:String(values.pending-held),paid:String(values.paid+held),heldAmount:"0",payoutStatus:"paid",paidAt:new Date().toISOString()};
 if((action==="decline"||action==="cancel")&&held>0&&["review","approved"].includes(data.payoutStatus))next={...next,available:String(values.available+held),pending:String(values.pending-held),heldAmount:"0",payoutStatus:action==="cancel"?"cancelled":"declined",declinedAt:new Date().toISOString()};
 if(action==="verify"){
  const key=data.selectedReferral||"arif";let credited:string[]=[];try{credited=JSON.parse(data.creditedReferrals||"[]");}catch{}
  if(!credited.includes(key)){next.available=String(values.available+300);next.earnings=String(Number(data.earnings||3600)+300);next.creditedReferrals=JSON.stringify([...credited,key]);}
  next.referralUpdates=updateReferral(data,key,{stage:"Potential",needs:""});
  next.verificationStatus="verified";next.selectedStage="Potential";next.selectedNeeds="";next.leadVerified="yes";
  next.newReferrals=JSON.stringify(parseRecords(data).map(record=>record.id===key?{...record,stage:"Potential",needs:""}:record));
 }
 if(action==="reject-lead"){next.verificationStatus="corrections";next.selectedNeeds=next.verificationReason||"Correct the documents and resubmit.";next.referralUpdates=updateReferral(data,data.selectedReferral||"arif",{needs:next.selectedNeeds});}
 return next;
}
export function validMobile(value:string){return /^(?:0?1)[3-9]\d{8}$/.test(value.replace(/\D/g,""));}
export function validateAccount(data:DemoData){if(data.accountType==="Manual")return !data.manualProvider?.trim()||!data.manualRecipient?.trim()||!data.manualDetails?.trim()?"Add the payment method, recipient name and payment details for your manual payout.":"";if(!data.account_holder_name?.trim())return "Enter the account holder’s name.";const digits=(data.account_number||"").replace(/\D/g,"");if(data.accountType==="bKash")return validMobile(digits)?"":"Enter a valid bKash mobile number.";if(digits.length<6||digits.length>24)return "Enter a valid bank account number.";if(!data.bank||!data.branch)return "Choose your bank and branch.";if(!/^\d{9}$/.test((data.routing_number||"").replace(/\D/g,"")))return "Enter the 9-digit routing number.";return "";}
export function safeStoredData(raw:string|null):DemoData {if(!raw)return {};try{const parsed=JSON.parse(raw);if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))return {};const result:DemoData={};for(const [key,value]of Object.entries(parsed))if(typeof value==="string"&&!["password","otp","credentialsPassword","resetPassword","resetConfirm","unlockDestination","authIntent","otpResendAt","googleName","googleEmail","authBusy","signupMethod"].includes(key))result[key]=value;
 // Apply the requested example-name change once, preserving the referral ID and details.
 if(result.referralExampleNameVersion!=="1"){
  const records=parseRecords(result);const renamed=new Set(records.filter(record=>record.id.startsWith("local-")&&record.name==="Saiham Hossain").map(record=>record.id));
  if(renamed.size){result.newReferrals=JSON.stringify(records.map(record=>renamed.has(record.id)?{...record,name:"Tanvir Ahmed"}:record));if(renamed.has(result.selectedReferral))result.selectedName="Tanvir Ahmed";}
  result.referralExampleNameVersion="1";
 }
 return result;}catch{return {};}}
export function snapshot(data:DemoData){const copy={...data};delete copy.password;delete copy.otp;delete copy.credentialsPassword;delete copy.resetPassword;delete copy.resetConfirm;delete copy.unlockDestination;delete copy.authIntent;delete copy.otpResendAt;delete copy.googleName;delete copy.googleEmail;delete copy.authBusy;delete copy.signupMethod;return JSON.stringify(copy);}
export function walletCsv(data:DemoData){const rows=[["Type","Amount (BDT)","Status","Reference"],["Available",data.available||"2100","Available",""],["In review",data.pending||"25600","In review",""],["Paid out",data.paid||"1500","Paid",""],["Latest request",data.requestAmount||data.amount||"2000",data.payoutStatus||"Sample",data.payoutId||"REQ-10582"]];return rows.map(row=>row.map(value=>'"'+String(value).replaceAll('"','""')+'"').join(',')).join('\r\n');}
/** Read time only from event handlers and effects, never from render. */
export const currentTime=()=>Date.now();
export async function passwordRecord(password:string,saltValue?:string){
 const salt=saltValue?Uint8Array.from(saltValue.match(/.{1,2}/g)??[],pair=>parseInt(pair,16)):crypto.getRandomValues(new Uint8Array(16));
 const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveBits"]);
 const result=await crypto.subtle.deriveBits({name:"PBKDF2",salt,iterations:100000,hash:"SHA-256"},key,256);
 return {passwordSalt:Array.from(salt,value=>value.toString(16).padStart(2,"0")).join(""),passwordHash:Array.from(new Uint8Array(result),value=>value.toString(16).padStart(2,"0")).join("")};
}
export async function passwordMatches(data:DemoData,password:string){if(data.accountAuthMethod==="google"&&!data.passwordHash)return false;return data.passwordHash&&data.passwordSalt?(await passwordRecord(password,data.passwordSalt)).passwordHash===data.passwordHash:password===data.credentialsPassword;}
