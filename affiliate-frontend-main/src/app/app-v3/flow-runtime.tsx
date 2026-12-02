"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { selectedEvent, publicEventMessage } from "./event-data";
import AppIcon from "../../components/AppIcon";
import { translate } from "./demo-i18n";
export const initialData: Record<string,string> = {profileName:"Nusrat Jahan",mobile:"1712 345 678",friendName:"Arif Hossain",friendMobile:"1819 224 466",university:"University of Dhaka",department:"BBA · 3rd year",email:"nusrat.jahan@du.ac.bd",password:"DemoPass123",terms:"yes",otp:"4827",amount:"2000",method:"bKash",test:"IELTS",english:"Yes",account_holder_name:"Nusrat Jahan",bank:"Dutch-Bangla Bank PLC",branch:"Dhanmondi",account_number:"107 151 0004821",routing_number:"090 260 434",budget:"",leadConfirmed:"yes",consent:"yes",ssc:"SSC_Certificate_Arif.pdf",hsc:"",passport:"Passport_Arif.jpg",academic:"HSC_Transcript_Arif.pdf",englishReport:"IELTS_TRF_6.5.pdf",receipt:"bkash_receipt_REQ-10582.png",available:"2100",pending:"25600",paid:"1500",earnings:"3600",language:"en",faceId:"yes",payoutFaceId:"yes",pushNotifications:"yes",credentialsMobile:"1712345678",credentialsPassword:"DemoPass123",paymentReference:"9KX4A2B7QH",paymentSender:"BHE Uni bKash ••210",paymentDate:"2026-12-10T16:05",selectedReferral:"rafiul",selectedName:"Rafiul Islam",selectedCourse:"MSc Data Science · Northbridge",selectedStage:"Applied",selectedNeeds:"IELTS certificate",intake:"Sep 2027"};
type DataContext = {data:Record<string,string>;setValue:(key:string,value:string)=>void};
const Context=createContext<DataContext>({data:initialData,setValue:()=>{}});
export const useFlowData=()=>useContext(Context);
export function FlowProvider({children,data,setValue}:{children:ReactNode}&DataContext){return <Context.Provider value={{data,setValue}}>{children}</Context.Provider>;}
const choices:Record<string,string[]>={intake:["Sep 2027","Jan 2028","Not sure"],english:["Yes","No"],test:["IELTS","PTE Academic","Duolingo English Test","TOEFL iBT","MOI letter","Other"],budget:["","৳18–22 lakh per year","৳10–18 lakh per year","৳22 lakh+ per year"],university:["University of Dhaka","North South University","BRAC University","Jahangirnagar University"],department:["BBA · 3rd year","BSc Computer Science · 2nd year","MBA · 1st year"],campaign:["Engineering 2027 · Riverside Tech","50% tuition scholarship · Northbridge","January MBA · Westmoor"],paymentSender:["BHE Uni bKash ••210","BHE Uni Bank ••2290"],bank:["Dutch-Bangla Bank PLC","BRAC Bank","Eastern Bank","City Bank"],branch:["Dhanmondi","Gulshan","Banani","Motijheel"]};
export function FlowInput({field,label,initial,className}:{field:string;label:string;initial:string;className?:string}){
 const {data,setValue}=useContext(Context);const value=data[field]??initial;const props={className, 'aria-label':translate(label,data.language), value, onChange:(event:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>setValue(field,event.target.value),style:{background:"transparent",border:0,outline:0,width:"100%",minWidth:0,fontFamily:"inherit",flex:"1 1 0%",textAlign:"left" as const},'data-flow-input':field};
 return choices[field]?<select {...props}>{[...new Set([value,...choices[field]])].map(option=><option key={option}>{option}</option>)}</select>:<input {...props} type={field==="password"&&data.passwordVisible!=="yes"?"password":field==="email"?"email":field==="paymentDate"?"datetime-local":"text"} inputMode={/mobile|number|routing/.test(field)?"tel":undefined}/>;
}

export function FlowCopyContent({kind,label="Copy"}:{kind:"referral"|"event"|"message"|"transaction";label?:string}){
 const {data}=useContext(Context);const copied=data[`copy_${kind}`]==="yes";
 return <span className="copy-feedback" data-copy-kind={kind} data-copied={copied}><AppIcon name={copied?"check-double":"copy"}/><span aria-live="polite">{translate(copied?"Copied":label,data.language)}</span></span>;
}
export function FlowOtp(){const {data,setValue}=useContext(Context);return <div className="flow-otp">{Array.from({length:6},(_,index)=><input key={index} aria-label={`Verification digit ${index+1}`} inputMode="numeric" autoComplete={index===0?"one-time-code":"off"} maxLength={6} value={data.otp[index]??""} onChange={event=>{const entered=event.target.value.replace(/\D/g,"");if(entered.length>1){setValue("otp",entered.slice(0,6));return;}const digits=Array.from({length:6},(_,i)=>data.otp[i]??" ");digits[index]=entered||" ";setValue("otp",digits.join("").trimEnd());if(entered)(event.target.nextElementSibling as HTMLInputElement|null)?.focus();}} onKeyDown={event=>{if(event.key==="Backspace"&&!data.otp[index]?.trim())(event.currentTarget.previousElementSibling as HTMLInputElement|null)?.focus();}} onPaste={event=>{event.preventDefault();setValue("otp",event.clipboardData.getData("text").replace(/\D/g,"").slice(0,6));}}/> )}</div>;}
export function FlowAmount({className}:{className?:string}){const{data,setValue}=useContext(Context);return <p data-ui-type="amount" className={className} style={{lineHeight:"64px",display:"flex",alignItems:"center"}}>৳<input aria-label="Payout amount" inputMode="numeric" value={Number(data.amount||0).toLocaleString("en-US")} onChange={event=>setValue("amount",event.target.value.replace(/\D/g,""))} style={{background:"transparent",outline:0,border:0,width:"5ch",font:"inherit",lineHeight:"64px",letterSpacing:"inherit"}}/></p>;}
export function FlowText({text,amount=false}:{text:string;amount?:boolean}){const{data}=useContext(Context);let result=text.replaceAll("Nusrat Jahan",data.profileName);
 const editableFriend=/^(AddReferral|ReferralDocuments|ReferralTestType|ReferralNoTest|Verification)/.test(data.activeScreen||"");
 if(editableFriend&&!/\.(pdf|jpg|png)/i.test(result)){const name=data.activeScreen?.startsWith("Verification")?(data.selectedName||data.friendName):data.friendName;result=result.replaceAll("Arif Hossain",name).replace(/\bArif\b/g,name.split(" ")[0]);}if(amount)result=result.replace(/2,000/g,Number(data.receiptMode==="historical"?1500:(data.requestAmount||data.amount||2000)).toLocaleString("en-US"));if(text.includes("Upload HSC certificate")&&data.hsc)result=data.hsc;if(text.includes("SSC_Certificate_Arif.pdf"))result=data.ssc||"Add SSC certificate";if(text.includes("HSC_Certificate_Arif.pdf"))result=data.hsc||"Add HSC certificate";
 if(data.activeScreen==="ReferralDetail"&&result.trim()==="RI")result=(data.selectedName||"Rafiul Islam").split(/\s+/).map(part=>part[0]).slice(0,2).join("");
 if(data.activeScreen==="ReferralDetail"&&result.trim()==="IELTS certificate")result=data.selectedNeeds||"No outstanding documents";
 if(data.activeScreen==="ReferralDetail")result=result.replaceAll("Rafiul Islam",data.selectedName||"Rafiul Islam").replaceAll("Rafiul",(data.selectedName||"Rafiul").split(" ")[0]).replaceAll("MSc Data Science · Northbridge University",data.selectedCourse||"MSc Data Science · Northbridge University");
 if(data.activeScreen==="PayoutDeclined"&&data.payoutReason&&/Bank account name/.test(result))result=data.payoutReason;
 for(const[name,key]of Object.entries({"HSC_Transcript_Arif.pdf":"academic","Passport_Arif.jpg":"passport","IELTS_TRF_6.5.pdf":"englishReport","bkash_receipt_REQ-10582.png":"receipt"}))if(result.includes(name))result=data[key]||`Add ${key} document`;
 result=result.replaceAll("REQ-10582",data.payoutId||"REQ-10582");
 if(data.activeScreen==="Profile"&&result.trim()==="English")result=data.language==="bn"?"বাংলা":"English";
 if(data.activeScreen==="ShareSheet"&&result.trim()==="Northbridge · 50% tuition scholarship")result=selectedEvent(data).title;
 if(data.profileEditing==="yes"){if(result.trim()==="Create account")result="Save changes";if(result.trim()==="Tell advisors who you are")result="Edit your profile";}
 if(amount){const value=Number(data.receiptMode==="historical"?1500:(data.requestAmount||data.amount||2000)).toLocaleString("en-US");result=result.replaceAll("2,000",value);if(data.requestMethod==="Bank")result=result.replaceAll("bKash","bank");}
 if(data.activeScreen==="PayoutAccount"&&data.accountType==="bKash"&&result.trim()==="Account number")result="bKash mobile number";
 if(data.activeScreen==="RequestPayout")result=result.replace("2,100 available",`${Number(data.available||2100).toLocaleString("en-US")} available`);
 if(result.includes("Resend code in"))return <FlowResend/>;
 return <>{translate(result,data.language)}</>;}
export const shareMessages={bn:"নর্থব্রিজ ইউনিভার্সিটি সেপ্টেম্বর ২০২৭ মাস্টার্সে ৫০% টিউশন স্কলারশিপ দিচ্ছে। আগ্রহী হলে এই লিংকে ফ্রি পরামর্শ নাও।",en:"Northbridge is halving tuition for September Masters. Want me to connect you with an advisor? It’s free."};
export function FlowMessage(){
 const{data,setValue}=useContext(Context);
 const language=data.messageLanguage==="en"?"en":"bn";
 const message=(data[`message_${language}`]||defaultShareMessage(data,language)).slice(0,500);
 return <div className="campaign-message-editor">
  <textarea id="campaign-message-editor" aria-label="Share message" aria-describedby="campaign-message-count" lang={language} maxLength={500} value={message} onChange={event=>setValue(`message_${language}`,event.target.value.slice(0,500))}/>
  <div className="campaign-message-footer">
   <label htmlFor="campaign-message-editor" aria-label="Edit share message"><AppIcon name="pen"/></label>
   <span id="campaign-message-count">{message.length} / 500</span>
  </div>
 </div>;
}

export function FlowValue({field,fallback="",className}:{field:string;fallback?:string;className?:string}){const{data}=useContext(Context);return <span className={className}>{translate(data[field]??fallback,data.language)}</span>;}
export function FlowResend(){const{data,setValue}=useContext(Context);const[seconds,setSeconds]=useState(0);useEffect(()=>{const tick=()=>setSeconds(Math.max(0,Math.ceil((Number(data.otpResendAt||0)-Date.now())/1000)));tick();const timer=setInterval(tick,1000);return()=>clearInterval(timer);},[data.otpResendAt]);return <button type="button" data-flow-action="resend-code" disabled={seconds>0} style={{font:"inherit",color:seconds?"#9895aa":"#283270",background:"none",border:0,cursor:seconds?"default":"pointer"}}>{seconds?`Resend code in 0:${String(seconds).padStart(2,"0")}`:translate("Send code",data.language)}</button>;}
export function FlowTimeline({children}:{children:ReactNode}){const{data}=useContext(Context);if(!data.selectedReferral||data.selectedReferral==="rafiul")return <>{children}</>;return <div className="flow-live-timeline"><h3>{translate("Timeline",data.language)}</h3><p><strong>{data.selectedStage||"Enquired"}</strong><span>{data.selectedNeeds||"No outstanding documents"}</span></p><p><strong>Referral created</strong><span>{data.selectedName} · {data.selectedCourse}</span></p>{data.lastReminderAt&&<p><strong>Reminder saved</strong><span>{new Date(data.lastReminderAt).toLocaleString()}</span></p>}</div>;}

export function defaultShareMessage(data:Record<string,string>,language:"en"|"bn"){return publicEventMessage(data,language);}
