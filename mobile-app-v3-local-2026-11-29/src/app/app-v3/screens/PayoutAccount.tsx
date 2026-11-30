import { FlowText } from "../flow-runtime";
import { FlowInput } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconShieldCheck = "/app/v3/assets/26862698-c5fc-41ca-99be-59c1dffd2df0.svg";
const imgIconChevronDown = "/app/v3/assets/9c1eecf5-3afa-4f1e-8fea-393fefa23eb8.svg";
const imgWiFi = "/app/v3/assets/aeb1f12c-fe9c-4585-a8e0-13e27df3badc.svg";
const imgIconChevronLeft = "/app/v3/assets/74547159-aa04-4382-9209-c50d698778d8.svg";
function IconShieldCheck({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="28:358" data-name="Icon/shield-check">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShieldCheck}/>
    </div>);
}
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
export default function AddPayoutAccount() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="210:1110" data-name="Add payout account">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="210:1129" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="210:1130" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="210:1131" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="210:1133" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1134" data-ui-type="body-strong"><FlowText text="&#xA;            Payout account&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="210:1135" data-name="Frame"/>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[8px] px-[20px] relative shrink-0 w-full" data-node-id="210:1136" data-name="Title">
        <p className="font-extrabold leading-[34px] relative shrink-0 text-[28px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.7px] w-full" data-node-id="210:1137" data-ui-type="h1"><FlowText text="&#xA;          Where should we send it?&#xA;        "/></p>
        <p className="font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="210:1138" data-ui-type="body"><FlowText text="&#xA;          Use an account in your own name — it must match your NID.&#xA;        "/></p>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pt-[20px] px-[20px] relative shrink-0 w-full" data-node-id="210:1140" data-name="Switch">
        <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex gap-[4px] items-start overflow-clip p-[4px] relative rounded-[999px] shrink-0 w-full" data-node-id="210:1139" data-name="Type">
          <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip py-[10px] relative rounded-[999px]" data-node-id="210:1141" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="210:1142" data-ui-type="label"><FlowText text="&#xA;              bKash&#xA;            "/></p>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip py-[10px] relative rounded-[999px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.08)]" data-node-id="210:1143" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1144" data-ui-type="label"><FlowText text="&#xA;              Bank account&#xA;            "/></p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pt-[20px] px-[20px] relative shrink-0 w-full" data-node-id="210:1145" data-name="Form">
        <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1146" data-name="Field · Account holder name">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="210:1147" data-ui-type="label"><FlowText text="&#xA;            Account holder name&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[10px] h-[50px] items-center overflow-clip pl-[16px] pr-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="210:1148" data-name="Frame">
            <FlowInput field="account_holder_name" label="Account holder name" initial="Nusrat Jahan" className="[word-break:break-word] font-medium leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="210:1150" data-name="Frame"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1151" data-name="Field · Bank">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="210:1152" data-ui-type="label"><FlowText text="&#xA;            Bank&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[10px] h-[50px] items-center overflow-clip pl-[16px] pr-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="210:1153" data-name="Frame">
            <FlowInput field="bank" label="Bank" initial="Dutch-Bangla Bank PLC" className="[word-break:break-word] font-medium leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="210:1155" data-name="Frame"/>
            <IconChevronDown className="relative shrink-0 size-[16px]"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1158" data-name="Field · Branch">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="210:1159" data-ui-type="label"><FlowText text="&#xA;            Branch&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[10px] h-[50px] items-center overflow-clip pl-[16px] pr-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="210:1160" data-name="Frame">
            <FlowInput field="branch" label="Branch" initial="Dhanmondi" className="[word-break:break-word] font-medium leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="210:1162" data-name="Frame"/>
            <IconChevronDown className="relative shrink-0 size-[16px]"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1165" data-name="Field · Account number">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="210:1166" data-ui-type="label"><FlowText text="&#xA;            Account number&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border-[1.5px] border-[var(--color-border-brand,#3e4a9c)] border-solid content-stretch flex gap-[10px] h-[50px] items-center overflow-clip pl-[16px] pr-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="210:1167" data-name="Frame">
            <FlowInput field="account_number" label="Account number" initial="107 151 0004821" className="[word-break:break-word] font-medium leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[20px] relative shrink-0 w-[2px]" data-node-id="210:1169" data-name="Rectangle"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="210:1170" data-name="Frame"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1171" data-name="Field · Routing number">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="210:1172" data-ui-type="label"><FlowText text="&#xA;            Routing number&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[10px] h-[50px] items-center overflow-clip pl-[16px] pr-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="210:1173" data-name="Frame">
            <FlowInput field="routing_number" label="Routing number" initial="090 260 434" className="[word-break:break-word] font-medium leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="210:1175" data-name="Frame"/>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="210:1176" data-name="Spacer"/>
      <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="210:1177" data-name="CTA">
        <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1178" data-name="Frame">
          <IconShieldCheck className="relative shrink-0 size-[14px]"/>
          <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[17px] min-w-px relative text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="210:1182" data-ui-type="caption"><FlowText text="&#xA;            Finance checks the name on your first payout. You can change accounts anytime.&#xA;          "/></p>
        </div>
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="210:1183" data-name="Button · Save account" data-ui-button="primary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="210:1184" data-ui-type="body-strong"><FlowText text="&#xA;            Save account&#xA;          "/></p>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="210:1185" data-name="Home Indicator"/>
    </div>);
}
