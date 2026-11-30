import { FlowText } from "../flow-runtime";
import { FlowInput } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconChevronDown = "/app/v3/assets/1abfc24f-b175-4d01-a28d-a041171e1422.svg";
const imgWiFi = "/app/v3/assets/23cf1798-b9cc-4892-8a34-36c6048fd9ad.svg";
const imgIconChevronLeft = "/app/v3/assets/4ee97bbe-a1bc-4f1e-8e0c-10d91bf829ce.svg";
const imgIconCheck = "/app/v3/assets/358fd961-eb05-4942-b879-658dcfbdfe14.svg";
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
export default function JoinAboutYou() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="177:422" data-name="Join · About you">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="177:441" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="177:442" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="177:443" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="flex-[1_0_0] h-[100px] min-w-px relative" data-node-id="177:445" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="177:446" data-name="Title">
        <div className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:447" data-name="Steps">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="177:448" data-name="Rectangle"/>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="177:449" data-name="Rectangle"/>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="177:450" data-name="Rectangle"/>
        </div>
        <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="177:451" data-ui-type="overline"><FlowText text="&#xA;          STEP 3 OF 3&#xA;        "/></p>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="177:452" data-name="Gap"/>
        <p className="[word-break:break-word] font-extrabold leading-[34px] min-w-full relative shrink-0 text-[28px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.7px] w-[min-content]" data-node-id="177:453" data-ui-type="h1"><FlowText text="&#xA;          Tell advisors who you are&#xA;        "/></p>
        <p className="[word-break:break-word] font-normal leading-[21px] min-w-full relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="177:454" data-ui-type="body"><FlowText text="&#xA;          Shown to your BHE Uni advisor — never to the friends you refer.&#xA;        "/></p>
      </div>
      <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip pt-[24px] px-[20px] relative shrink-0 w-full" data-node-id="177:455" data-name="Form">
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:456" data-name="Field · Full name">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="177:457" data-ui-type="label"><FlowText text="&#xA;            Full name&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="177:458" data-name="Frame" data-ui-surface="card">
            <FlowInput field="profileName" label="Full name" initial="Nusrat Jahan" className="[word-break:break-word] font-medium leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="177:460" data-name="Frame"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:461" data-name="Field · University">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="177:462" data-ui-type="label"><FlowText text="&#xA;            University&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="177:463" data-name="Frame" data-ui-surface="card">
            <FlowInput field="university" label="University" initial="University of Dhaka" className="[word-break:break-word] font-medium leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="177:465" data-name="Frame"/>
            <IconChevronDown className="relative shrink-0 size-[18px]"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:468" data-name="Field · Department & year">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="177:469" data-ui-type="label"><FlowText text="Department & year"/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="177:470" data-name="Frame" data-ui-surface="card">
            <FlowInput field="department" label="Department & year" initial="BBA · 3rd year" className="[word-break:break-word] font-medium leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="177:472" data-name="Frame"/>
            <IconChevronDown className="relative shrink-0 size-[18px]"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] h-[95px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:475" data-name="Field · Email (optional)">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="177:476" data-ui-type="label"><FlowText text="&#xA;            Email (optional)&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border-[1.5px] border-[var(--color-border-brand,#3e4a9c)] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="177:477" data-name="Frame" data-ui-surface="card">
            <FlowInput field="email" label="Email (optional)" initial="nusrat.jahan@du.ac.bd" className="[word-break:break-word] font-medium leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[22px] relative shrink-0 w-[2px]" data-node-id="177:479" data-name="Rectangle"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="177:480" data-name="Frame"/>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="177:481" data-name="Spacer"/>
      <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="177:482" data-name="CTA">
        <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:483" data-name="Frame">
          <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[22px]" data-node-id="177:484" data-name="Frame">
            <div className="relative shrink-0 size-[14px]" data-node-id="177:485" data-name="Icon/check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-medium leading-[0] min-w-px relative text-[13px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="177:487" data-ui-type="label">
            <span className="leading-[18px]"><FlowText text="I agree to the "/></span>
            <span className="leading-[18px] text-[color:var(--color-text-brand,#323d86)]"><FlowText text="Ambassador Terms "/></span>
            <span className="leading-[18px]"><FlowText text="and how rewards are paid."/></span>
          </p>
        </div>
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="177:488" data-name="Button · Create account" data-ui-button="primary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="177:489" data-ui-type="body-strong"><FlowText text="&#xA;            Create account&#xA;          "/></p>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[29px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="177:490" data-name="Home Indicator"/>
    </div>);
}
