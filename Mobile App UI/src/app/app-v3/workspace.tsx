"use client";
import { verificationChecks } from "./verification-model";
import BrandArrow from "./BrandArrow";
import GoogleSignInDialog from "./GoogleSignInDialog";
import { useAuth, type User } from "@/context/AuthContext";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePinnedStatusBar } from "./use-pinned-status-bar";
import MobileStatusBar from "./MobileStatusBar";
import MobileAuth from "./MobileAuth";
import { DEMO_EMAIL_CODE, emailKey, phoneKey, validEmail, validContactPhone, emailChallenge, verifyEmailCode, type EmailChallenge } from "./auth-model";
import QRCode from "qrcode";
import AppIcon from "../../components/AppIcon";
import catalog from "./catalog.json";
import controlBindings from "./control-bindings.json";
import { screenComponents } from "./screen-components";
import { buttonRoutes, defaultBack, groups, tabs } from "./flow";
import { FlowProvider, initialData, defaultShareMessage } from "./flow-runtime";
import { addReferral, allReferrals, balances, parseRecords, selectReferral, safeStoredData, snapshot, payoutDetails, updateLedger, validMobile, validateAccount, validateAmount, walletCsv, currentTime, passwordRecord, passwordMatches, type DemoData, type LedgerAction } from "./demo-model";
import { publicEventUrl, selectedEvent } from "./event-data";
import { DemoDialogPanel, type DemoDialog } from "./demo-dialog";
import s from "./workspace.module.css";
import "./runtime.css";
import "./mobile-design-system.css";

const storageKey="varsity-app-v3-local-demo";
const bindings=controlBindings as Record<string,Record<string,string>>;
const iconNames=["house","user-group","plus","wallet","user"];
const tabScreens=new Set(["Home","Campaigns","Referrals","Wallet","Profile"]);
const fileScreens=new Set(["ReferralDocuments","ReferralTestType","ReferralNoTest","VerificationChecklist"]);
const activeNames:Record<string,string>={Home:"Home",Campaigns:"Home",Referrals:"Referrals",Wallet:"Wallet",Profile:"Profile"};
const fileNames:Record<string,string>={ssc:"SSC_Certificate_Arif.pdf",hsc:"HSC_Certificate_Arif.pdf",academic:"HSC_Transcript_Arif.pdf",passport:"Passport_Arif.jpg",englishReport:"IELTS_TRF_6.5.pdf",receipt:"bkash_receipt_REQ-10582.png"};
const freshData=():DemoData=>({...initialData,credentialsEmail:initialData.email,loginIdentifier:initialData.mobile,accountType:"Bank account",activeScreen:"Splash",paymentAmount:"2000"});
const normalized=(value:string)=>value.replace(/\s+/g," ").trim();
const jsonMap=(value:string|undefined):Record<string,string>=>{try{return JSON.parse(value||"{}");}catch{return {};}};
const adminLeadRecords=[{name:"Arif Hossain",ambassador:"Nusrat Jahan",course:"Engineering 2027 · Riverside Tech"},{name:"Sumaiya Islam",ambassador:"Rakib Hasan",course:"MSc · Northbridge"},{name:"Tanjim Ahmed",ambassador:"Nusrat Jahan",course:"MBA · Westmoor"},{name:"Mim Akter",ambassador:"Sabbir Rahman",course:"BSc CS · Mapleton"},{name:"Rifat Karim",ambassador:"Anika Tabassum",course:"Nursing · Harbourview"},{name:"Shafin Chowdhury",ambassador:"Rakib Hasan",course:"MSc · Northbridge"}];
const adminPayoutRecords=[{name:"Nusrat Jahan",id:"REQ-10582",amount:"2000",method:"bKash",check:"Passed"},{name:"Rakib Hasan",id:"REQ-10579",amount:"3300",method:"Bank",check:"Passed"},{name:"Anika Tabassum",id:"REQ-10577",amount:"1200",method:"Bank",check:"Name mismatch"},{name:"Sabbir Rahman",id:"REQ-10574",amount:"4500",method:"bKash",check:"Passed"},{name:"Mahin Chowdhury",id:"REQ-10571",amount:"1800",method:"bKash",check:"Passed"}];

export default function AppV3Workspace(){
 const { logout } = useAuth();
 const [active,setActive]=useState("Splash");
 const [copiedActions,setCopiedActions]=useState<Record<string,boolean>>({});
 const copyTimers=useRef<Record<string,number>>({});
 useEffect(()=>()=>{Object.values(copyTimers.current).forEach(timer=>window.clearTimeout(timer));},[]);
 const [data,setData]=useState<DemoData>(freshData);
 const dataRef=useRef(data);
 const challenge=useRef<EmailChallenge|null>(null);
 const authProof=useRef<{email:string;expiresAt:number;method:"email"|"google"|"reset"}|null>(null);
 const authBusy=useRef(false);
 const [storageReady,setStorageReady]=useState(false);
 const [notice,setNotice]=useState("");const [error,setError]=useState("");
 const [dialog,setDialog]=useState<DemoDialog|null>(null);
 const [filter,setFilter]=useState("All");const [search,setSearch]=useState("");
 const [noResults,setNoResults]=useState(false);const [scale,setScale]=useState(1);const [resetNonce,setResetNonce]=useState(0);
 const [uploadFor,setUploadFor]=useState("hsc");
 const [canvasViewportHeight,setCanvasViewportHeight]=useState(844);
 const viewport=useRef<HTMLDivElement>(null);const device=useRef<HTMLDivElement>(null);const canvas=useRef<HTMLDivElement>(null);const fileInput=useRef<HTMLInputElement>(null);
 const history=useRef<string[]>([]);const currentScreen=useRef("Splash");const lastInput=useRef<HTMLInputElement|null>(null);
 const fileStore=useRef(new Map<string,{file:File;url:string}>());
 const entry=catalog.find(screen=>screen.component===active)??catalog[0];const ScreenComponent=screenComponents[active];const admin=entry.width>390;
 const statusHost=useRef<HTMLDivElement>(null);
 usePinnedStatusBar(canvas,statusHost,`${active}-${resetNonce}`,scale,!admin);
 const commit=useCallback((update:DemoData|((current:DemoData)=>DemoData))=>{const next=typeof update==="function"?update(dataRef.current):update;dataRef.current=next;setData(next);return next;},[]);
 const closeDialog=useCallback(()=>setDialog(null),[]);
 const openDialog=(value:DemoDialog)=>{setError("");setDialog(value);};
 const go=useCallback((next:string)=>{
  if(!Object.hasOwn(screenComponents,next))return;
  if(currentScreen.current!==next){history.current.push(currentScreen.current);window.history.pushState({appV3:true,screen:next},"",`/app-v3?screen=${next}`);}
  currentScreen.current=next;lastInput.current=null;commit(current=>({...current,activeScreen:next,search:""}));setActive(next);
  setError("");setNotice("");setDialog(null);setFilter("All");setSearch("");setNoResults(false);viewport.current?.scrollTo({top:0,behavior:"instant"});
 },[commit]);
 const completeGoogleSignIn=(user:User)=>{
  challenge.current=null;authProof.current=null;
  commit(current=>({...current,profileName:user.full_name,email:user.email||"",mobile:user.phone||"",credentialsEmail:user.email||"",credentialsMobile:phoneKey(user.phone||""),accountAuthMethod:"google",emailVerified:"yes",authenticated:"yes",onboardingComplete:"yes",authIntent:"",password:"",referralCode:user.referral_code,available:String(user.wallet_balance),earnings:String(user.total_earned)}));
  go(user.role==="admin"?"AdminVerification":"Home");
 };
 const back=()=>{if(history.current.length){window.history.back();return;}go(defaultBack[active]??"Home");};
 const setValue=useCallback((key:string,value:string)=>{commit(current=>({...current,[key]:value}));setError("");if(key==="search")setSearch(value);if(key==="english"&&currentScreen.current.startsWith("Referral"))go(value==="No"?"ReferralNoTest":"ReferralDocuments");},[commit,go]);
 useEffect(()=>{
  const next="Splash";
  let stored:DemoData={};try{stored=safeStoredData(localStorage.getItem(storageKey));}catch{}
  commit({...freshData(),...stored,activeScreen:next});currentScreen.current=next;setActive(next);window.history.replaceState({appV3:true,screen:next},"",next==="Splash"?"/app-v3":`/app-v3?screen=${next}`);setStorageReady(true);
  const pop=(event:PopStateEvent)=>{const next=event.state?.screen??new URLSearchParams(window.location.search).get("screen");if(next&&Object.hasOwn(screenComponents,next)){history.current.pop();currentScreen.current=next;commit(current=>({...current,activeScreen:next}));setActive(next);setError("");setDialog(null);setFilter("All");setSearch("");setNoResults(false);setNotice("");viewport.current?.scrollTo({top:0});}};
  window.addEventListener("popstate",pop);return()=>window.removeEventListener("popstate",pop);
 },[commit]);
 useEffect(()=>{if(storageReady)try{localStorage.setItem(storageKey,snapshot(data));}catch{}},[data,storageReady]);
 useEffect(()=>()=>{for(const item of fileStore.current.values())URL.revokeObjectURL(item.url);},[]);
 useEffect(()=>{
  if(active==="Splash"){const complete=()=>{const current=dataRef.current;go(current.authenticated==="yes"?(current.faceId==="no"?"Home":"FaceUnlock"):"OnboardingLink");};window.addEventListener("app-v3:splash-complete",complete);return()=>window.removeEventListener("app-v3:splash-complete",complete);}
  if(active!=="FaceUnlock")return;
  const timer=window.setTimeout(()=>{const target=dataRef.current.unlockDestination||"Home";commit(current=>({...current,authenticated:"yes",unlockDestination:""}));go(target);},data.faceId==="no"&&!data.unlockDestination?0:2400);
  return()=>window.clearTimeout(timer);
 },[active,go,commit,data.faceId,data.unlockDestination]);
 useEffect(()=>{
  if(active!=="Wallet")return;
  const chart=canvas.current?.querySelector<HTMLElement>('[data-node-id="183:683"]');
  if(!chart)return;
  if(!("IntersectionObserver" in window)){chart.dataset.chartVisible="true";return;}
  const observer=new window.IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){chart.dataset.chartVisible="true";observer.disconnect();}},{threshold:.25});
  observer.observe(chart);
  return()=>observer.disconnect();
 },[active,resetNonce]);
 // Filter strips support touch swipes, trackpads, mouse wheels and keyboard focus.
 useEffect(()=>{
  const strips=Array.from(canvas.current?.querySelectorAll<HTMLElement>('[data-name="Filters"],.events-news-filters,.opportunity-tabs')??[]);
  const cleanup=strips.map(strip=>{
   const wheel=(event:WheelEvent)=>{
    if(event.ctrlKey||Math.abs(event.deltaX)>Math.abs(event.deltaY)||strip.scrollWidth<=strip.clientWidth)return;
    const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?strip.clientWidth:1);
    const next=Math.max(0,Math.min(strip.scrollWidth-strip.clientWidth,strip.scrollLeft+delta));
    if(next===strip.scrollLeft)return;
    event.preventDefault();strip.scrollLeft=next;
   };
   const focus=(event:FocusEvent)=>{const item=event.target as HTMLElement;item.scrollIntoView?.({block:"nearest",inline:"nearest"});};
   strip.addEventListener("wheel",wheel,{passive:false});strip.addEventListener("focusin",focus);
   return()=>{strip.removeEventListener("wheel",wheel);strip.removeEventListener("focusin",focus);};
  });
  return()=>cleanup.forEach(dispose=>dispose());
 },[active,resetNonce]);
 useEffect(()=>{if(!notice)return;const timer=window.setTimeout(()=>setNotice(""),4000);return()=>window.clearTimeout(timer);},[notice]);
 useLayoutEffect(()=>{
  if(!device.current)return;
  const measure=()=>{
   const frame=device.current;if(!frame||!frame.clientWidth||!frame.clientHeight)return;
   // Phones fill the available width; short viewports scroll instead of shrinking the UI.
   const phone=!admin&&window.matchMedia("(max-width:720px)").matches;
   const nextScale=phone?frame.clientWidth/entry.width:Math.min(1,frame.clientWidth/entry.width,admin?1:frame.clientHeight/844);
   setScale(nextScale);setCanvasViewportHeight(frame.clientHeight/nextScale);
  };
  measure();const observer=new ResizeObserver(measure);observer.observe(device.current);
  window.addEventListener("resize",measure);
  return()=>{observer.disconnect();window.removeEventListener("resize",measure);};
 },[entry.width,admin]);
 useEffect(()=>{
  const root=canvas.current;if(!root)return;
  const bind=()=>{
   root.querySelectorAll<HTMLElement>('[data-node-id]').forEach(node=>{const action=bindings[active]?.[node.dataset.nodeId||""];if(!action)return;node.dataset.flowAction=action;
    if(!["INPUT","SELECT","TEXTAREA","BUTTON"].includes(node.tagName)){node.tabIndex=0;node.setAttribute("role",action.startsWith("setting:")?"switch":action.startsWith("evidence:")||action.startsWith("consent:")?"checkbox":"button");}
    if(!node.getAttribute("aria-label"))node.setAttribute("aria-label",normalized(node.textContent||node.dataset.name||action));
    const [kind,...rest]=action.split(":");const value=rest.join(":");
    if(["setting","evidence","consent"].includes(kind)){const key=kind==="evidence"?`evidence_${value}`:kind==="consent"?(value==="friend"?"consent":"terms"):value;const checked=data[key]!=="no";node.setAttribute("aria-checked",String(checked));node.dataset.checked=String(checked);if(kind==="setting")node.setAttribute("aria-label",normalized(node.closest('[data-name^="Row /"]')?.textContent||value));}
    if(["filter","admin-filter","method","amount","account-type","message-language","language"].includes(kind)&&value!=="choose"){
     const selected=kind==="filter"||kind==="admin-filter"?filter===value:kind==="method"?data.method===value:kind==="amount"?(value==="all"?data.amountPreset==="all":data.amount===value):kind==="account-type"?data.accountType===value:kind==="message-language"?(data.messageLanguage||"bn")===value:data.language===value;
     node.dataset.selected=String(selected);node.setAttribute("aria-pressed",String(selected));
     if(kind==="filter"||kind==="amount"){node.style.background=selected?(kind==="amount"?"var(--ui-brand, #283270)":"#1a1832"):"transparent";node.querySelectorAll<HTMLElement>('p').forEach(text=>text.style.color=selected?"white":"#6b6882");}
     if(["message-language","language"].includes(kind)){node.style.background=selected?"#283270":"transparent";node.querySelectorAll<HTMLElement>("p").forEach(text=>text.style.color=selected?"white":"#6b6882");}
     if(kind==="method"){node.style.borderColor=selected?"#283270":"#e5e2eb";const radio=node.lastElementChild as HTMLElement|null;if(radio){radio.style.borderColor=selected?"#283270":"#c9c6d4";radio.style.borderWidth=selected?"6px":"1px";}}
    }
    if(kind==="preview-file"){node.dataset.flowFile=value;node.dataset.fileAvailable=String(Boolean(data[value]));}
   });
   root.querySelectorAll<HTMLElement>('[data-name^="Notif · "]').forEach(node=>{const action=bindings[active]?.[node.dataset.nodeId||""]||"";node.dataset.read=data.notificationsRead==="yes"||data[`read_${action.slice(13)}`]==="yes"?"yes":"no";});
  };
  bind();const observer=new MutationObserver(bind);observer.observe(root,{childList:true,subtree:true});return()=>observer.disconnect();
 },[active,data,filter]);
 useEffect(()=>{
  const root=canvas.current;if(!root)return;const selector=active==="Campaigns"?'[data-event-card]':active==="Notifications"?'[data-name^="Notif · "]':active.startsWith("Admin")?'[data-name^="Row · "]':active==="Referrals"||active==="Home"?'[data-name^="Row /"],[data-referral-row]':"";
  if(!selector){setNoResults(false);return;}
  const apply=()=>{const rows=root.querySelectorAll<HTMLElement>(selector);let count=0;rows.forEach(row=>{
   const text=(row.textContent??"").toLowerCase();const group=filter.toLowerCase();let visible=!search||text.includes(search.toLowerCase());
   if(group!=="all"&&!(active==="Campaigns")){
    if(["uk","canada","australia"].includes(group))visible&&=(row.dataset.name??"").toLowerCase().includes(group);
    else if(group==="enrolled")visible&&=row.dataset.stage?row.dataset.stage==="Enrolled":/enrol|nabila/.test(text);
    else if(group==="needs you")visible&&=row.hasAttribute("data-needs")?Boolean(row.dataset.needs):/rafiul|documents|ielts/.test(text);
    else if(group==="in progress")visible&&=row.dataset.stage?row.dataset.stage!=="Enrolled":!/nabila|rafiul/.test(text);
    else if(group==="money")visible&&=active==="Notifications"?row.dataset.category==="money":/৳|bkash/.test(text);
    else if(group==="referrals")visible&&=active==="Notifications"?row.dataset.category==="referrals":/rafiul|tasnia|arif/.test(text);
    else if(group==="campaigns")visible&&=active==="Notifications"?row.dataset.category==="campaigns":/event|news/.test(text);
    else if(group==="closing soon")visible&&=/westmoor|kingsbridge|mapleton/i.test(row.dataset.name??"");
    else if(active.startsWith("Admin")){const index=(row.dataset.name??"").split("·")[1]?.trim()??"0";const statuses=jsonMap(dataRef.current[active==="AdminVerification"?"adminLeadStatuses":"adminPayoutStatuses"]);const status=statuses[index]||(index==="0"?(active==="AdminVerification"?dataRef.current.verificationStatus:dataRef.current.payoutStatus):"")||(active==="AdminVerification"?"pending":"review");const wanted=/approv/.test(group)?"approved":/paid/.test(group)?"paid":/declin/.test(group)?"declined":/resubmission/.test(group)?"corrections":/verified/.test(group)?"verified":/eligible/.test(group)?"ineligible":active==="AdminVerification"?"pending":"review";visible&&=status===wanted;}
   }
   row.hidden=!visible;if(visible)count++;
  });if(active==="Notifications")root.querySelectorAll<HTMLElement>('[data-name="Today"],[data-name="Yesterday"],[data-name="Earlier"]').forEach(section=>{section.hidden=![...section.querySelectorAll<HTMLElement>('[data-name^="Notif · "]')].some(row=>!row.hidden);});setNoResults(rows.length>0&&count===0);};
  apply();const observer=new MutationObserver(apply);observer.observe(root,{childList:true,subtree:true});return()=>observer.disconnect();
 },[active,filter,search,data.contentKind,data.newReferrals,data.adminLeadStatuses,data.adminPayoutStatuses,data.payoutStatus,data.verificationStatus]);
 const referralUrl=()=>`${window.location.origin}/r/NUSR814`;
 const campaignUrl=()=>publicEventUrl(data);
 const currentMessage=()=>data.messageLanguage==="en"?(data.message_en||defaultShareMessage(data,"en")):(data.message_bn||defaultShareMessage(data,"bn"));
 const copy=async(text:string,label="Copied",key?:string)=>{try{await navigator.clipboard.writeText(text);if(key){window.clearTimeout(copyTimers.current[key]);setCopiedActions(current=>({...current,[key]:true}));copyTimers.current[key]=window.setTimeout(()=>{setCopiedActions(current=>({...current,[key]:false}));delete copyTimers.current[key];},20000);}else setNotice(label);}catch{openDialog({kind:"info",title:"Select and copy",body:text});}};
 const showQr=async(campaign=false)=>{const url=campaign?campaignUrl():referralUrl();try{openDialog({kind:"info",title:"Share your referral link",body:url,qr:await QRCode.toDataURL(url,{width:260,margin:2,color:{dark:"#283270",light:"#ffffff"}})});}catch{setError("Could not create the QR code. Try copying the link.");}};
 const pickFile=(kind:string,source?:string)=>{const field=kind==="current"?uploadFor:kind;setUploadFor(field);if(fileInput.current){fileInput.current.accept=source?.includes("PDF")?"application/pdf":source?.includes("photo")||source?.includes("gallery")?"image/jpeg,image/png":"application/pdf,image/jpeg,image/png";if(source?.includes("photo"))fileInput.current.setAttribute("capture","environment");else fileInput.current.removeAttribute("capture");fileInput.current.click();}};
 const previewFile=(field:string)=>{const stored=fileStore.current.get(field);openDialog({kind:"file",title:field==="receipt"?"Payout receipt":"Document preview",filename:stored?.file.name||data[field]||fileNames[field]||"Sample document",url:stored?.url,mime:stored?.file.type,target:field});};
 const useSampleFile=()=>{const field=!data.ssc?"ssc":"hsc";setValue(field,fileNames[field]||"Sample_document.pdf");if(field==="hsc")go(data.english==="No"?"ReferralNoTest":"ReferralTestType");setNotice("Sample document added locally");};
 const applyLedger=(action:LedgerAction)=>{try{commit(current=>updateLedger(current,action));return true;}catch(error){setError(error instanceof Error?error.message:"Could not update this record.");return false;}};
 const reminder=(name=data.selectedName||"Rafiul Islam")=>{commit(current=>({...current,composeMessage:`Hi ${name.split(" ")[0]}, just checking in on your university application. Please share the outstanding documents with your BHE Uni advisor so your next step can move forward.`}));openDialog({kind:"reminder",title:`Remind ${name.split(" ")[0]}`,body:"Edit and save a reminder locally, or open WhatsApp to send it yourself.",target:name});};
 const startReferral=()=>{commit(current=>({...current,draftId:String(currentTime()),lastSubmittedDraft:"",profileEditing:"no",friendName:"",friendEmail:"",friendMobile:"",friendCourse:"",referralCounsellorId:"",referralCounsellorName:"",consent:"no"}));go("AddReferral");};
 const ensureRequest=()=>{const current=dataRef.current;if(["review","approved"].includes(current.payoutStatus))return true;if(current.payoutStatus==="paid"){setError("This request has already been paid. Create a new request from Wallet.");return false;}return applyLedger("request");};
 const submit=async(button:string,next:string)=>{
  const current=dataRef.current;
  if(button==="Get started — it’s free"){
   challenge.current=null;authProof.current=null;
   commit(value=>({...value,authIntent:"register",signupMethod:"email",profileEditing:"no",email:"",mobile:"",profileName:"",password:"",otp:"",terms:"no",counsellor:"",counsellorId:"",authBusy:"no"}));
   go("JoinMobile");return;
  }
  if(button==="I already have an account"||button==="Use password instead"){challenge.current=null;authProof.current=null;commit(value=>({...value,authIntent:"signin",profileEditing:"no"}));}
  if(button==="Use a one-time code instead"){setError("Sign in with your email or mobile number and password. Use Forgot password for email recovery.");return;}
  if(active==="JoinMobile"){
   if(!validEmail(current.email||"")){setError("Enter a valid email address.");return;}
   if(current.authIntent!=="reset"&&!validContactPhone(current.mobile||"")){setError("Enter a valid Bangladeshi contact number. No SMS verification is required.");return;}
   if(current.authIntent!=="reset"&&(emailKey(current.email)===emailKey(current.credentialsEmail||initialData.email)||phoneKey(current.mobile)===phoneKey(current.credentialsMobile||""))){openDialog({kind:"existing-account",title:"You already have an account",body:"This email or mobile number belongs to the account saved on this device. Sign in to continue, or reset your password if you’ve forgotten it."});return;}
   const purpose=current.authIntent==="reset"?"reset":"register";
   if(challenge.current?.email===emailKey(current.email)&&challenge.current.purpose===purpose&&currentTime()<challenge.current.resendAt){setError(`Please wait ${Math.ceil((challenge.current.resendAt-currentTime())/1000)} seconds before requesting another email code.`);return;}
   challenge.current=emailChallenge(current.email,purpose,currentTime());authProof.current=null;
   commit(value=>({...value,authIntent:purpose,signupMethod:"email",otp:"",otpResendAt:String(challenge.current!.resendAt)}));
   go("JoinCode");setNotice(`Local email code: ${DEMO_EMAIL_CODE}. No email is sent.`);return;
  }
  if(active==="JoinCode"){
   const purpose=current.authIntent==="reset"?"reset":"register";
   const problem=verifyEmailCode(challenge.current,current.email,purpose,current.otp,currentTime());
   if(problem){setError(problem);return;}
   if(purpose==="reset"&&emailKey(current.email)!==emailKey(current.credentialsEmail||initialData.email)){setError("Invalid or expired email code. Request a new code for your registered email.");return;}
   authProof.current={email:emailKey(current.email),expiresAt:currentTime()+30*60_000,method:purpose==="reset"?"reset":"email"};
   commit(value=>({...value,otp:""}));
   if(purpose==="reset"){openDialog({kind:"reset-password",title:"Set a new password",body:"Use at least 8 characters. This updates the local prototype account."});return;}
   go("JoinProfile");return;
  }
  if(active==="JoinProfile"){
   if(!current.profileName.trim()||!validEmail(current.email||"")||!validContactPhone(current.mobile||"")){setError("Full name, valid email and a valid contact number are required.");return;}
   if(current.profileEditing==="yes"){commit(value=>({...value,profileEditing:"no",credentialsMobile:phoneKey(value.mobile)}));go("Profile");setNotice("Profile saved");return;}
   if(!authProof.current||authProof.current.email!==emailKey(current.email)||authProof.current.expiresAt<=currentTime()||authProof.current.method==="reset"){setError("Verify your email before creating an account. Return to the email step.");return;}
   if(current.terms!=="yes"){setError("Accept the Rewards Terms and Conditions and Privacy Policy to continue.");return;}
   const google=authProof.current.method==="google";
   if(phoneKey(current.mobile)===phoneKey(current.credentialsMobile||"")){setError("This mobile number already has a local account. Use a different number or sign in.");return;}
   if(!google&&current.password.length<8){setError("Create a password with at least 8 characters.");return;}
   if(authBusy.current)return;
   authBusy.current=true;commit(value=>({...value,authBusy:"yes"}));
   try{
    const record=google?{passwordHash:"",passwordSalt:""}:await passwordRecord(current.password);
    authProof.current=null;challenge.current=null;
    commit(value=>({...value,...record,credentialsEmail:emailKey(current.email),credentialsMobile:phoneKey(current.mobile),credentialsPassword:"",password:"",accountAuthMethod:google?"google":"email",termsAcceptedAt:new Date(currentTime()).toISOString(),emailVerified:"yes",authenticated:"yes",authIntent:"",onboardingComplete:"yes",authBusy:"no"}));
    go("Home");
   }catch{setError("Account creation requires Web Crypto on localhost or HTTPS.");}
   finally{authBusy.current=false;commit(value=>({...value,authBusy:"no"}));}
   return;
  }
  if(active==="SignIn"){
   const identifier=current.loginIdentifier?.trim()||"";
   const matches=identifier.includes("@")?emailKey(identifier)===emailKey(current.credentialsEmail||initialData.email):validContactPhone(identifier)&&phoneKey(identifier)===phoneKey(current.credentialsMobile||"");
   if(!matches||!current.password||!await passwordMatches(current,current.password)){setError("Incorrect email, mobile number or password.");return;}
   const destination=current.unlockDestination||(current.faceId==="no"?"Home":"FaceUnlock");
   commit(value=>({...value,authenticated:"yes",password:"",authIntent:"",unlockDestination:""}));go(destination);return;
  }
  if(active==="AddReferral"){
   if(!current.friendName?.trim()||!validEmail(current.friendEmail||"")||!validContactPhone(current.friendMobile||"")||current.consent!=="yes"){setError("Enter a full name, valid email address and phone number, and confirm consent.");return;}
   const draft=current.draftId||"direct-referral";
   if(current.lastSubmittedDraft!==draft||!current.lastSubmittedReferral)commit(value=>({...addReferral(value),draftId:draft,lastSubmittedDraft:draft}));
   go("Referrals");setNotice("Referral saved. Your advisor can review the details.");return;
  }
  if(["ReferralDocuments","ReferralNoTest","ReferralTestType"].includes(active)){
   if(!current.ssc||!current.hsc){setError("Both SSC and HSC certificates are required. Add a file or use a sample document.");return;}
   if(current.lastSubmittedDraft!==current.draftId||!current.lastSubmittedReferral){commit(value=>({...addReferral(value),lastSubmittedDraft:value.draftId||"sample"}));}
  }
  if(active==="VerificationChecklist"){if(!verificationChecks(current).every(Boolean)){setError("Complete all five checks: academic document, passport, English evidence, confirmation and study plan.");return;}commit(value=>({...value,verificationStatus:"review"}));}
  if(active==="RequestPayout"){const issue=validateAmount(current);if(issue){setError(issue);return;}}
  if(active==="PayoutAccount"){
   const issue=validateAccount(current);if(issue){setError(issue);return;}
   if(current.accountType==="Manual"){commit(value=>({...value,method:"Manual",manualAccountSaved:"yes",accountSaved:"yes"}));go("RequestPayout");setNotice("Payout account saved");return;}
   commit(value=>{const next={...value,method:value.accountType==="bKash"?"bKash":"Bank",[value.accountType==="bKash"?"bkashNumber":"bankAccountNumber"]:value.account_number,accountSaved:"yes"};delete next.bkashDraft;delete next.bankDraft;return next;});go("RequestPayout");setNotice("Payout account saved");return;
  }
  if(active==="ReviewPayout"){
   if(!applyLedger("request"))return;
   if(current.method!=="Manual"&&current.payoutFaceId!=="no"){commit(value=>({...value,unlockDestination:"PayoutReview"}));go("FaceUnlock");return;}
  }
  if(button==="Cancel request"){openDialog({kind:"confirm-cancel",title:"Cancel this request?",body:"The held amount will return to your available local demo balance."});return;}
  if(button==="Update bank account"){commit(value=>({...value,accountType:"Bank account",account_number:value.bankAccountNumber||"107 151 0004821"}));go("PayoutAccount");return;}
  if(button==="Send to bKash instead"){commit(value=>({...value,method:"bKash"}));go("RequestPayout");return;}
  if(button==="Not eligible"){setValue("decisionReason","Passport photo is blurry. Please replace it and resubmit.");openDialog({kind:"reject-lead",title:"Request document corrections"});return;}
  if(button==="Verify as potential · ৳300"){
   if(Array.from({length:5},(_,index)=>current[`evidence_${index}`]).some(value=>value==="no")){setError("Confirm all five evidence checks before verifying the lead.");return;}
   commit(value=>({...value,selectedReferral:value.selectedReferral==="rafiul"?"arif":value.selectedReferral}));applyLedger("verify");go("VerificationApproved");return;
  }
  if(button==="Decline"){setValue("decisionReason","The account holder name does not match the profile. Please update it.");openDialog({kind:"decline",title:"Decline the payout request"});return;}
  if(button==="Approve ৳2,000"){if(!ensureRequest())return;applyLedger("approve");commit(value=>({...value,paymentAmount:value.requestAmount||value.amount}));go("AdminPayment");return;}
  if(button==="Confirm payment sent"){
   if(!ensureRequest())return;
   if(!current.paymentReference?.trim()||!current.receipt){setError("Add the transaction reference and receipt before confirming.");return;}
   if(Number(current.paymentAmount.replace(/\D/g,""))!==Number(current.requestAmount||current.amount)){setError("The recorded amount must match the payout request.");return;}
   if(!applyLedger("paid"))return;go("PayoutPaid");return;
  }
  if(button==="Refer another friend"){startReferral();return;}
  go(next);
 };
 const download=(content:string,name:string,type="text/csv;charset=utf-8")=>{const url=URL.createObjectURL(new Blob([content],{type}));const link=document.createElement("a");link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 const execute=(action:string,node?:HTMLElement)=>{
  const [kind,...rest]=action.split(":");const value=rest.join(":");const current=dataRef.current;
  if(kind==="auth"){
   if(value==="existing-signin"){challenge.current=null;authProof.current=null;commit(data=>({...data,authIntent:"signin",loginIdentifier:data.credentialsEmail||data.email,password:"",profileEditing:"no"}));go("SignIn");return;}
   if(value==="existing-reset"){challenge.current=null;authProof.current=null;commit(data=>({...data,authIntent:"reset",email:data.credentialsEmail||data.email,otp:"",password:""}));go("JoinMobile");return;}
   if(value==="register"){void submit("Get started — it’s free","JoinMobile");return;}
   if(value==="signin"){challenge.current=null;authProof.current=null;commit(data=>({...data,authIntent:"signin",password:"",profileEditing:"no"}));go("SignIn");return;}
   if(value==="google"){
    authProof.current=null;
    commit(data=>({...data,authIntent:active==="SignIn"?"signin":"register",googleName:"",googleEmail:""}));
    openDialog({kind:"google-signin",title:"Continue with Google"});return;
   }
  }
  if(kind==="button"){
   if(["Remind","Remind on WhatsApp"].includes(value)){reminder();return;}
   if(value==="Copy"){void copy(campaignUrl(),"Copied","event");return;}
   if(value==="Ask the advisor"){execute("advisor");return;}
   if(value==="Report a problem"){openDialog({kind:"problem",title:"Report a payout problem"});return;}
   const next=buttonRoutes[active]?.[value];if(next)submit(value,next);else setNotice("This control is ready. Choose the next step in the flow.");return;
  }
  if(kind==="go"){if(value==="AddReferral")startReferral();else if(value==="ReferralDocuments"){const record=allReferrals(current).find(record=>record.id===current.selectedReferral);if(record)commit(data=>({...data,friendName:record.name,friendMobile:record.mobile,friendEmail:record.email||"",friendCourse:record.course,draftId:`existing-${record.id}`,lastSubmittedDraft:`existing-${record.id}`,lastSubmittedReferral:record.id}));go(value);}else go(value);return;}
  if(kind==="back"){back();return;}
  if(kind==="tab"){if(value==="Refer")startReferral();else go(tabs[value]??"Home");return;}
  if(kind==="unlock"){const destination=current.unlockDestination||"Home";commit(data=>({...data,authenticated:"yes",unlockDestination:""}));go(destination);return;}
  if(kind==="edit-profile"){commit(data=>({...data,profileEditing:"yes"}));go("JoinProfile");return;}
  if(kind==="logout"){openDialog({kind:"confirm-logout",title:"Log out?",body:"Your profile, local referrals and preferences will stay on this device."});return;}
  if(kind==="reset-password"){challenge.current=null;authProof.current=null;commit(data=>({...data,authIntent:"reset",email:"",otp:"",password:""}));go("JoinMobile");return;}
  if(kind==="change-mobile"){authProof.current=null;challenge.current=null;commit(data=>({...data,otp:""}));go("JoinMobile");return;}
  if(kind==="resend-code"){
   if(!challenge.current||challenge.current.email!==emailKey(current.email)){setError("Return to the email step and request a code.");return;}
   const remaining=Math.ceil((challenge.current.resendAt-currentTime())/1000);
   if(remaining>0){setNotice(`You can resend in ${remaining} seconds.`);return;}
   challenge.current=emailChallenge(current.email,challenge.current.purpose,currentTime());authProof.current=null;
   commit(data=>({...data,otp:"",otpResendAt:String(challenge.current!.resendAt)}));setNotice(`New local email code: ${DEMO_EMAIL_CODE}`);return;
  }
  if(kind==="keypad"){
   const key=active==="JoinCode"?"otp":lastInput.current?.dataset.flowInput||"mobile";const raw=current[key]||"";const input=lastInput.current;
   if(key==="otp"){const label=input?.getAttribute("aria-label")||"";const index=label.match(/digit (\d)/)?.[1];const position=index?Number(index)-1:Math.min(raw.trim().length,5);const digits=Array.from({length:6},(_,i)=>raw[i]||" ");if(value==="delete")digits[position]=" ";else digits[position]=value;setValue(key,digits.join("").trimEnd());requestAnimationFrame(()=>{const next=canvas.current?.querySelectorAll<HTMLInputElement>(".flow-otp input")[Math.max(0,Math.min(5,position+(value==="delete"?-1:1)))];next?.focus();});return;}
   const start=input?.selectionStart??raw.length;const end=input?.selectionEnd??start;const next=value==="delete"?(start===end?raw.slice(0,Math.max(0,start-1))+raw.slice(end):raw.slice(0,start)+raw.slice(end)):raw.slice(0,start)+value+raw.slice(end);setValue(key,next);return;
  }
  if(kind==="consent"){const key=value==="friend"?"consent":"terms";setValue(key,current[key]==="yes"?"no":"yes");return;}
  if(kind==="setting"){setValue(value,current[value]==="no"?"yes":"no");return;}
  if(kind==="language"){if(value==="choose"){openDialog({kind:"language",title:"Language"});return;}setValue("language",value);closeDialog();return;}
  if(kind==="message-language"){setValue("messageLanguage",value);return;}
  if(kind==="edit-message"){canvas.current?.querySelector("textarea")?.focus();return;}
  if(kind==="copy"){void copy(value==="transaction"?payoutDetails(current).reference:value==="campaign"?campaignUrl():value==="message"?`${active==="CampaignDetail"?defaultShareMessage(current,current.language==="bn"?"bn":"en"):currentMessage()}\n${campaignUrl()}`:referralUrl(),value==="transaction"?"Transaction reference copied":"Copied",value==="campaign"?"event":value);return;}
  if(kind==="qr"){void showQr(value==="campaign");return;}
  if(kind==="share"){
   if(value==="QR code"){void showQr(true);return;}
   const message=value==="referral"?`Explore your study options with BHE Uni. Leave your details and an admissions advisor will call you.\n${referralUrl()}`:value==="reminder-whatsapp"?current.composeMessage:`${currentMessage()}\n${campaignUrl()}`;
   if(value==="WhatsApp"||value==="reminder-whatsapp"){window.open(`https://wa.me/?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");setNotice("WhatsApp composer opened. You choose the recipient and send.");return;}
   if(navigator.share){void navigator.share({title:selectedEvent(current).title,text:message}).catch(error=>{if(!(error instanceof Error&&error.name==="AbortError"))void copy(message,"Sharing unavailable; message copied");});}else void copy(message,"Message copied; paste it into your chosen app");return;
  }
  if(kind==="filter"||kind==="admin-filter"){setFilter(value);return;}
  if(kind==="search"){openDialog({kind:"search",title:"Search"});return;}

  if(kind==="referral"){const next=selectReferral(current,value);commit(next);go(next.selectedReferral==="arif"&&next.selectedStage==="Enquired"?"VerificationChecklist":"ReferralDetail");return;}
  if(kind==="reminder"){reminder(value||current.selectedName);return;}
  if(kind==="notification"){commit(data=>({...data,[`read_${value}`]:"yes"}));if(value.includes("1,500")){commit(data=>({...data,receiptMode:"historical"}));go("PayoutPaid");}else if(value.includes("BHE UNI event recap")){commit(data=>({...data,contentKind:"event",eventId:"webinar-open-day-2026"}));go("CampaignDetail");}else if(value.includes("9 more")){go("Profile");}else if(value.includes("+৳500")){commit(data=>selectReferral(data,"sadia"));go("ReferralDetail");}else if(value.includes("Arif")){commit(data=>selectReferral(data,"arif"));go("VerificationChecklist");}else {commit(data=>selectReferral(data,value.includes("Tasnia")?"tasnia":"rafiul"));go("ReferralDetail");}return;}
  if(kind==="read-notifications"){setValue("notificationsRead","yes");setNotice("All notifications marked as read");return;}
  if(kind==="amount"){setValue("amount",value==="all"?String(balances(current).available):value);setValue("amountPreset",value);return;}
  if(kind==="method"){setValue("method",value);return;}
  if(kind==="account-type"&&value==="Manual"){commit(data=>({...data,accountType:"Manual",manualRecipient:data.manualRecipient||data.account_holder_name||data.profileName}));return;}
  if(kind==="account-type"){commit(data=>({...data,[data.accountType==="bKash"?"bkashDraft":"bankDraft"]:data.account_number,accountType:value,account_number:value==="bKash"?(data.bkashDraft??data.bkashNumber??(phoneKey(data.mobile)?`0${phoneKey(data.mobile)}`:"")):(data.bankDraft??data.bankAccountNumber??"107 151 0004821")}));return;}
  if(kind==="account-list"){openDialog({kind:"accounts",title:"Payout methods"});return;}
  if(kind==="edit-account"){commit(data=>({...data,bkashDraft:data.bkashNumber||"01712345678",bankDraft:data.bankAccountNumber||"107 151 0004821",accountType:value,account_number:value==="bKash"?(data.bkashNumber||"01712345678"):(data.bankAccountNumber||"107 151 0004821")}));go("PayoutAccount");return;}
  if(kind==="upload"){pickFile(value);return;}
  if(kind==="upload-source"){pickFile("current",value);return;}
  if(kind==="replace"){pickFile(value);return;}
  if(kind==="remove-file"){const field=value==="auto"?node?.closest<HTMLElement>('[data-flow-file]')?.dataset.flowFile:value;if(field){const file=fileStore.current.get(field);if(file)URL.revokeObjectURL(file.url);fileStore.current.delete(field);setValue(field,"");setNotice("Document removed. Click the empty slot to add another.");}return;}
  if(kind==="preview-file"){if(!current[value])pickFile(value);else previewFile(value);return;}
  if(kind==="select"){const select=node?.querySelector<HTMLSelectElement>(`select[data-flow-input="${value}"]`);if(select){select.focus();try{select.showPicker?.();}catch{}}return;}
  if(kind==="test"){setValue("test",value);go("ReferralDocuments");return;}
  if(kind==="evidence"){setValue(`evidence_${value}`,current[`evidence_${value}`]==="no"?"yes":"no");return;}
  if(kind==="advisor"){setValue("composeMessage","");openDialog({kind:"advisor",title:"Tanvir Ahmed · Advisor",body:"Local conversation history. No message is transmitted to an advisor.",target:current.selectedName||current.friendName});return;}
  if(kind==="support"){openDialog({kind:value==="terms"?"terms":value==="problem"?"problem":"help",title:value==="terms"?"Terms & privacy":value==="problem"?"Report a problem":"Help centre"});return;}
  if(kind==="activity"){openDialog({kind:"activity",title:"Wallet activity"});return;}
  if(kind==="export"){download(walletCsv(current),"varsity-wallet.csv");setNotice("Wallet CSV downloaded");return;}
  if(kind==="admin-nav"){if(value==="Lead verification")go("AdminVerification");else if(value==="Payout requests")go("AdminPayouts");else if(value==="Campaigns")go("Campaigns");else openDialog({kind:value==="Settings"?"settings":value==="Ambassadors"?"ambassadors":"admin-overview",title:value});return;}
  if(kind==="admin-row"){
   const index=Number(value);if(index===0){setNotice("Selected the current ambassador’s sample record");return;}
   const lead=active==="AdminVerification";const record=lead?adminLeadRecords[index]:adminPayoutRecords[index];openDialog({kind:"admin-record",title:lead?"Lead review":"Payout review",body:"Review this local sample record. This does not change another person’s real account.",record:{...record,kind:lead?"lead":"payout",index:String(index)}});return;
  }
  if(kind==="ambassador"){openDialog({kind:"info",title:value,body:value===current.profileName?`Your local wallet: ৳${balances(current).available.toLocaleString("en-US")} available.`:"Sample ambassador from the Figma admin queue. Select a lead or payout to review their record."});return;}
  if(kind==="admin-record"&&dialog?.record){const lead=dialog.record.kind==="lead",index=dialog.record.index;const key=lead?"adminLeadStatuses":"adminPayoutStatuses";const status=value==="approve"?(lead?"verified":"approved"):(lead?"ineligible":"declined");if(value==="approve"&&dialog.record.check==="Name mismatch"){setError("Resolve the account-name mismatch before approval.");return;}commit(data=>({...data,[key]:JSON.stringify({...jsonMap(data[key]),[index]:status})}));closeDialog();setNotice(`${dialog.record.name}: ${status}`);return;}
 };
 const handleClick=(event:MouseEvent<HTMLDivElement>)=>{const target=event.target as HTMLElement;if(target.closest("input,select,textarea"))return;const node=target.closest<HTMLElement>('[data-flow-action]');if(node&&event.currentTarget.contains(node)){event.preventDefault();execute(node.dataset.flowAction!,node);}};
 const submitDialog=async()=>{
  if(!dialog)return;const current=dataRef.current;
  if(dialog.kind==="confirm-cancel"){if(applyLedger("cancel")){go("Wallet");setNotice("Request cancelled. The held amount is available again.");}return;}
  if(dialog.kind==="confirm-logout"){logout({redirect:false});commit(data=>({...data,authenticated:"no",password:"",authIntent:"signin"}));go("SignIn");return;}
  if(dialog.kind==="reset-password"){
   if(!authProof.current||authProof.current.method!=="reset"||authProof.current.expiresAt<=currentTime()||authProof.current.email!==emailKey(current.credentialsEmail||initialData.email)){setError("Verify your registered email before resetting the password.");return;}
   if((current.resetPassword||"").length<8||current.resetPassword!==current.resetConfirm){setError("Use at least 8 characters and enter the same password twice.");return;}
   let record;try{record=await passwordRecord(current.resetPassword);}catch{setError("Password reset requires Web Crypto on localhost or HTTPS.");return;}
   authProof.current=null;challenge.current=null;
   commit(data=>({...data,...record,credentialsPassword:"",password:"",resetPassword:"",resetConfirm:"",authenticated:"yes",authIntent:""}));go("Home");setNotice("Password updated. You are signed in.");return;
  }
  if(dialog.kind==="reminder"||dialog.kind==="advisor"){
   if(!current.composeMessage?.trim()){setError("Write a message first.");return;}
   let messages:{text:string;at:string;target:string}[]=[];try{messages=JSON.parse(current.messages||"[]");}catch{}
   messages.push({text:current.composeMessage,at:new Date().toISOString(),target:dialog.target||current.selectedName});commit(data=>({...data,messages:JSON.stringify(messages),composeMessage:"",lastReminderAt:dialog.kind==="reminder"?new Date().toISOString():data.lastReminderAt||""}));
   if(dialog.kind==="reminder")closeDialog();setNotice("Message saved locally");return;
  }
  if(dialog.kind==="help"||dialog.kind==="problem"){
   if(!current.helpSubject?.trim()||!current.helpMessage?.trim()){setError("Add a subject and message.");return;}const id=`LOCAL-${currentTime().toString().slice(-6)}`;let requests:unknown[]=[];try{requests=JSON.parse(current.supportRequests||"[]");}catch{}requests.push({id,subject:current.helpSubject,message:current.helpMessage});commit(data=>({...data,supportRequests:JSON.stringify(requests),helpSubject:"",helpMessage:""}));openDialog({kind:"info",title:`Request ${id} saved`,body:"Your support request is saved in the local prototype. It has not been sent to a real support team."});return;
  }
  if(dialog.kind==="decline"){if(!current.decisionReason?.trim()){setError("Enter a reason for the decision.");return;}commit(data=>({...data,payoutReason:data.decisionReason}));applyLedger("decline");go("PayoutDeclined");return;}
  if(dialog.kind==="reject-lead"){if(!current.decisionReason?.trim()){setError("Enter the corrections needed.");return;}commit(data=>({...data,verificationReason:data.decisionReason}));applyLedger("reject-lead");go("VerificationRejected");return;}
 };
 const onFileSelected=(file:File)=>{
  if(file.size>10*1024*1024){setError("Choose a PDF, JPG, or PNG up to 10 MB.");return;}
  if(!["application/pdf","image/jpeg","image/png"].includes(file.type)){setError("Choose a PDF, JPG, or PNG file.");return;}
  const previous=fileStore.current.get(uploadFor);if(previous)URL.revokeObjectURL(previous.url);fileStore.current.set(uploadFor,{file,url:URL.createObjectURL(file)});setValue(uploadFor,file.name);
  if(uploadFor==="hsc")go(data.english==="No"?"ReferralNoTest":"ReferralTestType");else if(dialog?.kind==="file")closeDialog();setNotice(`${file.name} added locally`);
 };
 const restart=()=>{history.current=[];for(const item of fileStore.current.values())URL.revokeObjectURL(item.url);fileStore.current.clear();commit(freshData());currentScreen.current="Splash";setActive("Splash");setResetNonce(value=>value+1);setError("");setDialog(null);window.history.replaceState({appV3:true,screen:"Splash"},"","/app-v3");};
 return <FlowProvider data={{...data,copy_referral:copiedActions.referral?"yes":"",copy_event:copiedActions.event?"yes":"",copy_message:copiedActions.message?"yes":"",copy_transaction:copiedActions.transaction?"yes":""}} setValue={setValue}><main className={s.workspace}>
  <aside className={s.tools}>
   <Link className={s.back} href="/"><BrandArrow direction="left" /> Landing page</Link><p className={s.eyebrow}>BHE UNI AMBASSADORS</p><h1>App v3 <span>· 2027</span></h1><p className={s.intro}>Complete local prototype · {catalog.length} screens</p>
   <div className={s.workspaceActions}><button onClick={back}><BrandArrow direction="left" /> Back</button><button onClick={restart}>Restart from Splash</button></div>
   <nav className={s.screenList} aria-label="Browse every Figma screen">{groups.map(group=><details key={group.label} open={group.screens.includes(active)}><summary>{group.label}<span>{group.screens.length}</span></summary>{group.screens.map(name=><button key={name} onClick={()=>go(name)} aria-current={active===name?"page":undefined}>{catalog.find(screen=>screen.component===name)?.name}</button>)}</details>)}</nav>
   <div className={s.notes}><strong>{admin?"Desktop admin":"390 px · Mobile"} · Local demo</strong><p>Sample data from Figma. Email code: <b>{DEMO_EMAIL_CODE}</b>. Face ID is simulated. Files stay local; no payments or messages are sent.</p>{fileScreens.has(active)&&<button className={s.sampleButton} onClick={useSampleFile}>Use sample document</button>}
   {active==="VerificationReview"&&<div className={s.scenarios}><strong>Advisor outcome</strong><button onClick={()=>{applyLedger("verify");go("VerificationApproved");}}>Verified</button><button onClick={()=>{applyLedger("reject-lead");go("VerificationRejected");}}>Needs corrections</button></div>}
   {active==="PayoutReview"&&<div className={s.scenarios}><strong>Finance outcome</strong><button onClick={()=>{if(ensureRequest()&&applyLedger("paid"))go("PayoutPaid");}}>Paid</button><button onClick={()=>{applyLedger("decline");go("PayoutDeclined");}}>Declined</button></div>}
   <a href={`https://www.figma.com/design/UXEDWVcg0IipuScodm25lK?node-id=${entry.id.replace(":","-")}`} target="_blank" rel="noreferrer">Open this screen in Figma <BrandArrow /></a></div>
  </aside>
  <section className={s.stage} aria-label={`${entry.name} design preview`}>
   <div className={s.screenLabel}><strong>{entry.name}</strong><span>{entry.width} × {entry.height}</span></div>
   <div ref={device} className={`${s.device} ${admin?s.desktop:"mobile-ui"}`} lang={data.language==="bn"?"bn":"en"}>
    {!admin&&<div ref={statusHost} className={s.fixedStatusBar} aria-hidden="true"><MobileStatusBar scale={scale} transparent={active==="ShareSheet"} dark={["Splash","OnboardingLink","OnboardingRewards","ShareSheet"].includes(active)}/></div>}
    <div ref={viewport} className={s.viewport} tabIndex={0} aria-label={`Scroll the ${entry.name} screen`}>
     <div key={`${active}-${resetNonce}`} ref={canvas} data-mobile-canvas={!admin || undefined} className={s.canvas} data-flow-screen={active} data-has-tabs={tabScreens.has(active)} data-otp-ready={data.otp.replace(/\s/g,"").length===6} data-ready={Boolean(data.hsc)} data-budget={Boolean(data.budget)} data-consent={data.consent} data-terms={data.terms} data-method={data.method} data-language={data.language} data-account-type={data.accountType} data-notifications-read={data.notificationsRead} style={{width:entry.width,height:Math.max(844,entry.height,admin?0:canvasViewportHeight),zoom:scale,marginInline:"auto"}} onClick={handleClick} onFocusCapture={event=>{const target=event.target as HTMLInputElement;if(target.tagName==="INPUT")lastInput.current=target;}} onKeyDown={event=>{if(["Enter"," "].includes(event.key)&&["button","switch","checkbox"].includes((event.target as HTMLElement).getAttribute("role")||"")){event.preventDefault();(event.target as HTMLElement).click();}}}>{["JoinMobile","JoinCode","JoinProfile","SignIn"].includes(active)?<MobileAuth screen={active} data={data} onChange={setValue} onAction={execute}/>:<ScreenComponent/>}</div>
     {noResults&&<p className={s.emptyResults} role="status">No results match this search or filter.</p>}
    </div>
    {tabScreens.has(active)&&<div className={s.fixedBottomNav} style={{bottom:24*scale}}><nav className={s.mobileTabs} style={{zoom:scale}} aria-label="App navigation">{Object.entries(tabs).map(([label,target],index)=><button key={label} onClick={()=>execute(`tab:${label}`)} aria-current={activeNames[active]===label?"page":undefined} className={label==="Refer"?s.referTab:undefined}><span><AppIcon name={iconNames[index]} style={{fontSize:label==="Refer"?28:24}}/></span>{label}</button>)}</nav></div>}
    {!admin&&<div className={s.fixedHomeIndicator} data-system-home-indicator aria-hidden="true" style={{width:134*scale,height:5*scale,bottom:8*scale,backgroundColor:active==="Splash"?"#fff":"#1a1832"}}/>}
    {(error||notice)&&<div className={`${s.toast} ${error?s.error:""}`} role={error?"alert":"status"}>{error||notice}<button onClick={()=>{setError("");setNotice("");}} aria-label="Dismiss notification">×</button></div>}
    {dialog?.kind==="google-signin"&&<GoogleSignInDialog onAuthenticated={completeGoogleSignIn} intent={data.authIntent==="signin"?"signin":"signup"} onClose={closeDialog}/>}
    {dialog&&dialog.kind!=="google-signin"&&<DemoDialogPanel dialog={dialog} data={data} onClose={closeDialog} onSubmit={submitDialog} onAction={execute} onChange={setValue}/>}
   </div>
   {fileScreens.has(active)&&<button className={s.sampleButton} onClick={useSampleFile}>Use sample document</button>}
   {active==="VerificationReview"&&<div className={s.stateActions}><button onClick={()=>{applyLedger("verify");go("VerificationApproved");}}>Preview verified</button><button onClick={()=>{applyLedger("reject-lead");go("VerificationRejected");}}>Preview corrections</button></div>}
   {active==="PayoutReview"&&<div className={s.stateActions}><button onClick={()=>{if(ensureRequest()&&applyLedger("paid"))go("PayoutPaid");}}>Preview paid</button><button onClick={()=>{applyLedger("decline");go("PayoutDeclined");}}>Preview declined</button></div>}
   <p className={s.localHint}>Editable React screens · Click through the app or choose any screen on the left.</p>
  </section>
  <input ref={fileInput} className={s.hiddenInput} type="file" accept="application/pdf,image/jpeg,image/png" onChange={event=>{const file=event.target.files?.[0];if(file)onFileSelected(file);event.target.value="";}}/>
 </main></FlowProvider>;
}
