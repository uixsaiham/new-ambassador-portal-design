"use client";
import AppIcon from "../../components/AppIcon";
import { useFlowData } from "./flow-runtime";
import s from "./manual-payout.module.css";

export function ManualPayoutOption() {
 const {data,setValue}=useFlowData();
 const selected=data.method==="Manual";
 return <div className={s.option}>
  <button type="button" className={s.choice} data-name="Method · Manual payout" data-ui-surface="card" data-selected={selected} aria-pressed={selected} onClick={()=>setValue("method","Manual")}>
   <span className={s.icon}><AppIcon name="money-bill-transfer"/></span>
   <span><strong>Manual payout</strong><small>Arrange payment with our finance team</small></span>
   <span className={`${s.radio} payout-method-radio`} data-selected={selected} aria-hidden="true"/>
  </button>
  {selected&&<div className={s.fields}>
   <p>Tell finance how you would like to receive your payment.</p>
   <label>Payment method<input aria-label="Manual payment method" maxLength={80} placeholder="e.g. Nagad or cash collection" value={data.manualProvider||""} onChange={event=>setValue("manualProvider",event.target.value)}/></label>
   <label>Recipient name<input aria-label="Manual recipient name" maxLength={100} placeholder="Name of the person receiving payment" value={data.manualRecipient||""} onChange={event=>setValue("manualRecipient",event.target.value)}/></label>
   <label>Payment details<textarea aria-label="Manual payment details" maxLength={500} rows={2} placeholder="Account / mobile number, or collection instructions" value={data.manualDetails||""} onChange={event=>setValue("manualDetails",event.target.value)}/></label>
  </div>}
 </div>;
}
export function ManualPayoutSummary() {
 const {data}=useFlowData();
 const draft=data.activeScreen==="ReviewPayout";
 if((draft?data.method:data.requestMethod)!=="Manual"||(!draft&&data.receiptMode==="historical"))return null;
 const prefix=draft?"manual":"requestManual";
 return <dl className={s.summary} aria-label="Manual payout details">{[["Method","Provider"],["Recipient","Recipient"],["Details","Details"]].map(([label,key])=><div key={key}><dt>{label}</dt><dd>{data[prefix+key]||"—"}</dd></div>)}</dl>;
}
