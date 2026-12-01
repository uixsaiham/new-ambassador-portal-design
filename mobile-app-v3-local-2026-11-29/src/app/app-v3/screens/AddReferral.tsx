import { FlowText } from "../flow-runtime";
import { useFlowData, FlowInput } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconChevronDown = "/app/v3/assets/6105fb1d-0370-4d99-b8de-e1ce0a47c169.svg";
const imgWiFi = "/app/v3/assets/6e5da314-0ca6-470b-9b9c-dcc7f74a86d1.svg";
const imgIconChevronLeft = "/app/v3/assets/4ed5307a-b507-4f5e-829e-dcacea592dd1.svg";
const imgIconCheck = "/app/v3/assets/20f248cb-e983-440c-8805-fd5d17622296.svg";
function IconChevronDown({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:71" data-name="Icon/chevron-down">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronDown}/>
    </div>);
}
type StatusBarProps = {
    className?: string;
    theme?: "Light";
};
function StatusBar({ className, theme = "Light" }: StatusBarProps) {
    return (<div className={className || "content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative w-[402px]"} data-node-id="109:577">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px overflow-clip relative" data-node-id="109:578" data-name="Left">
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0a0a0f] text-[17px] tracking-[-0.17px] whitespace-nowrap" data-node-id="109:579" data-ui-type="h3">
          9:41
        </p>
      </div>
      <div className="bg-black h-[37px] relative rounded-[18.5px] shrink-0 w-[125px]" data-node-id="109:580" data-name="Dynamic Island"/>
      <div className="content-stretch flex flex-[1_0_0] gap-[7px] items-center justify-center min-w-px overflow-clip relative" data-node-id="109:581" data-name="Right">
        <div className="content-stretch flex gap-[2px] items-end overflow-clip relative shrink-0" data-node-id="109:582" data-name="Cellular">
          <div className="bg-[#0a0a0f] h-[4px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:583" data-name="Rectangle"/>
          <div className="bg-[#0a0a0f] h-[6.5px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:584" data-name="Rectangle"/>
          <div className="bg-[#0a0a0f] h-[9px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:585" data-name="Rectangle"/>
          <div className="bg-[#0a0a0f] h-[11.5px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:586" data-name="Rectangle"/>
        </div>
        <div className="h-[12px] relative shrink-0 w-[16px]" data-node-id="109:587" data-name="Wi-Fi">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWiFi}/>
        </div>
        <div className="content-stretch flex gap-[1.5px] items-center overflow-clip relative shrink-0" data-node-id="109:591" data-name="Battery">
          <div className="border border-[rgba(10,10,15,0.38)] border-solid content-stretch flex h-[12.5px] items-start overflow-clip p-[2px] relative rounded-[4px] shrink-0 w-[25px]" data-node-id="109:592" data-name="Body">
            <div className="bg-[#0a0a0f] flex-[1_0_0] h-full min-w-px relative rounded-[2.2px]" data-node-id="109:593" data-name="Level"/>
          </div>
          <div className="bg-[rgba(10,10,15,0.4)] h-[4px] relative rounded-[1px] shrink-0 w-[1.5px]" data-node-id="109:594" data-name="Cap"/>
        </div>
      </div>
    </div>);
}
export default function AddReferral() {
    const {data,setValue}=useFlowData();
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="182:789" data-name="Add referral">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="182:808" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="182:809" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="182:810" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="182:812" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:813" data-ui-type="body-strong"><FlowText text="&#xA;            New referral&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="182:814" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="182:815" data-name="Title">
        <div className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="227:1200" data-name="Steps">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="227:1201" data-name="Rectangle"/>
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="227:1202" data-name="Rectangle"/>
        </div>
        <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="227:1203" data-ui-type="overline"><FlowText text="&#xA;          STEP 1 OF 2 · DETAILS&#xA;        "/></p>
        <p className="[word-break:break-word] font-extrabold leading-[34px] min-w-full relative shrink-0 text-[28px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.7px] w-[min-content]" data-node-id="182:816" data-ui-type="h1"><FlowText text="&#xA;          Refer a friend directly&#xA;        "/></p>
        <p className="[word-break:break-word] font-normal leading-[21px] min-w-full relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="182:817" data-ui-type="body"><FlowText text="&#xA;          Already spoke to someone? Add them and an advisor will call within 2 working days.&#xA;        "/></p>
      </div>
      <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip pt-[24px] px-[20px] relative shrink-0 w-full" data-node-id="182:818" data-name="Form">
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="182:819" data-name="Field · Friend’s full name">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="182:820" data-ui-type="label"><FlowText text="&#xA;            Friend’s full name&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="182:821" data-name="Frame" data-ui-surface="card">
            <FlowInput field="friendName" label="Friend’s full name" initial="Arif Hossain" className="[word-break:break-word] font-medium leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="182:824" data-name="Field · Mobile number">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="182:825" data-ui-type="label"><FlowText text="&#xA;            Mobile number&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border-[1.5px] border-[var(--color-border-brand,#3e4a9c)] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="182:826" data-name="Frame" data-ui-surface="card">
            <p className="[word-break:break-word] font-bold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:827" data-ui-type="body-strong">
              +880
            </p>
            <div className="bg-[var(--color-border-default,#e5e2eb)] h-[22px] relative shrink-0 w-px" data-node-id="182:828" data-name="Rectangle"/>
            <FlowInput field="friendMobile" label="Mobile number" initial="1819 224 466" className="[word-break:break-word] font-medium leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="182:832" data-name="Field · Campaign">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="182:833" data-ui-type="label"><FlowText text="&#xA;            Campaign&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="182:834" data-name="Frame" data-ui-surface="card">
            <FlowInput field="campaign" label="Campaign" initial="Engineering 2027 · Riverside Tech" className="[word-break:break-word] font-medium leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="182:836" data-name="Frame"/>
            <IconChevronDown className="relative shrink-0 size-[18px]"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="182:839" data-name="Frame">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="182:840" data-ui-type="label"><FlowText text="&#xA;            Preferred intake&#xA;          "/></p>
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex gap-[4px] items-start overflow-clip p-[4px] relative rounded-[999px] shrink-0 w-full" data-node-id="182:841" data-name="Frame">
            <button type="button" className="bg-[var(--color-bg-surface,white)] content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip py-[10px] relative rounded-[999px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.08)]" data-node-id="182:842" data-name="Frame" aria-pressed={data.intake === "Sep 2027"} onClick={()=>setValue("intake","Sep 2027")} style={{background:data.intake === "Sep 2027"?"#fff":"transparent",boxShadow:data.intake === "Sep 2027"?"0 1px 3px #00000014":"none"}}>
              <p className="[word-break:break-word] font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:843" data-ui-type="label"><FlowText text="&#xA;                Sep 2027&#xA;              "/></p>
            </button>
            <button type="button" className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip py-[10px] relative rounded-[999px]" data-node-id="182:844" data-name="Frame" aria-pressed={data.intake === "Jan 2028"} onClick={()=>setValue("intake","Jan 2028")} style={{background:data.intake === "Jan 2028"?"#fff":"transparent",boxShadow:data.intake === "Jan 2028"?"0 1px 3px #00000014":"none"}}>
              <p className="[word-break:break-word] font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="182:845" data-ui-type="label"><FlowText text="&#xA;                Jan 2028&#xA;              "/></p>
            </button>
            <button type="button" className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip py-[10px] relative rounded-[999px]" data-node-id="182:846" data-name="Frame" aria-pressed={data.intake === "Not sure"} onClick={()=>setValue("intake","Not sure")} style={{background:data.intake === "Not sure"?"#fff":"transparent",boxShadow:data.intake === "Not sure"?"0 1px 3px #00000014":"none"}}>
              <p className="[word-break:break-word] font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="182:847" data-ui-type="label"><FlowText text="&#xA;                Not sure&#xA;              "/></p>
            </button>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="182:848" data-name="Spacer"/>
      <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="182:849" data-name="CTA">
        <div className="bg-[var(--color-bg-brand-tint,rgba(230,232,244,0.35))] border border-[var(--color-border-brand,#3e4a9c)] border-solid content-stretch flex gap-[12px] items-start overflow-clip px-[16px] py-[14px] relative rounded-[16px] shrink-0 w-full" data-node-id="182:850" data-name="Consent" data-ui-surface="card">
          <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[22px]" data-node-id="182:851" data-name="Frame">
            <div className="relative shrink-0 size-[14px]" data-node-id="182:852" data-name="Icon/check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="182:854" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] w-full" data-node-id="182:855" data-ui-type="body-strong"><FlowText text="&#xA;              Arif agreed to share these details&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="182:856" data-ui-type="caption"><FlowText text="&#xA;              Local demo: consent is saved; no SMS is sent.&#xA;            "/></p>
          </div>
        </div>
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="182:857" data-name="Button · Continue" data-ui-button="primary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="182:858" data-ui-type="body-strong"><FlowText text="&#xA;            Continue&#xA;          "/></p>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="182:859" data-name="Home Indicator"/>
    </div>);
}
