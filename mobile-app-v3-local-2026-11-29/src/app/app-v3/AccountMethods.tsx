"use client";
import { useFlowData } from "./flow-runtime";
import s from "./manual-payout.module.css";
export function AccountMethods(){
 const {data}=useFlowData();
 return <div className={s.accountMethods} role="group" aria-label="Payout account method">{[["bKash","bKash/Nagot"],["Bank account","Bank transfer"],["Manual","Other manual"]].map(([value,label])=><button type="button" key={value} data-node-id={value==="bKash"?"210:1141":value==="Bank account"?"210:1143":undefined} data-flow-action={`account-type:${value}`} aria-pressed={(data.accountType||"Bank account")===value}>{label}</button>)}</div>;
}
export function ManualAccountFields(){
 const {data,setValue}=useFlowData();
 if(data.accountType!=="Manual")return null;
 return <div className={`${s.fields} ${s.accountFields}`}>
  <p>Nagad, Rocket or another payment service.</p>
  <label>Account holder name<input aria-label="Manual account holder name" maxLength={100} value={data.manualRecipient||""} onChange={e=>setValue("manualRecipient",e.target.value)}/></label>
  <label>Payment service / manual method<input aria-label="Manual payment method" placeholder="e.g. Nagad or Rocket" maxLength={80} value={data.manualProvider||""} onChange={e=>setValue("manualProvider",e.target.value)}/></label>
  <label>Account number / recipient details<textarea aria-label="Manual payment details" rows={2} maxLength={500} value={data.manualDetails||""} onChange={e=>setValue("manualDetails",e.target.value)}/></label>
 </div>;
}
