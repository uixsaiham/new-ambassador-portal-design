import { FlowText } from "../flow-runtime";
import { FlowInput } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconEye = "/app/v3/assets/9b519c7c-1d0d-4191-aef0-12dad5b4d794.svg";
const imgIconLock = "/app/v3/assets/c780db5d-b6f1-4261-bac1-38483cee8b59.svg";
const imgWiFi = "/app/v3/assets/3af26eaa-21ff-4089-8d0a-c36e35899450.svg";
const imgIconChevronLeft = "/app/v3/assets/def8463b-412f-4800-a692-0b4d76269929.svg";
function IconEye({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:127" data-name="Icon/eye">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconEye}/>
    </div>);
}
function IconLock({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:123" data-name="Icon/lock">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock}/>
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
export default function SignIn() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="177:541" data-name="Sign in">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="177:560" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="177:561" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="177:562" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="flex-[1_0_0] h-[100px] min-w-px relative" data-node-id="177:564" data-name="Frame"/>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="177:565" data-name="Title">
        <p className="font-extrabold leading-[34px] relative shrink-0 text-[28px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.7px] w-full" data-node-id="177:566" data-ui-type="h1"><FlowText text="&#xA;          Welcome back&#xA;        "/></p>
        <p className="font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="177:567" data-ui-type="body"><FlowText text="&#xA;          Sign in to see your referrals and earnings.&#xA;        "/></p>
      </div>
      <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip pt-[28px] px-[20px] relative shrink-0 w-full" data-node-id="177:568" data-name="Form">
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:569" data-name="Field · Mobile number">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="177:570" data-ui-type="label"><FlowText text="&#xA;            Mobile number&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="177:571" data-name="Frame" data-ui-surface="card">
            <p className="[word-break:break-word] font-bold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="177:572" data-ui-type="body-strong">
              +880
            </p>
            <div className="bg-[var(--color-border-default,#e5e2eb)] h-[22px] relative shrink-0 w-px" data-node-id="177:573" data-name="Rectangle"/>
            <FlowInput field="mobile" label="Mobile number" initial="1712 345 678" className="[word-break:break-word] font-medium leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="177:575" data-name="Frame"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:576" data-name="Field · Password">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="177:577" data-ui-type="label"><FlowText text="&#xA;            Password&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border-[1.5px] border-[var(--color-border-brand,#3e4a9c)] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="177:578" data-name="Frame" data-ui-surface="card">
            <IconLock className="relative shrink-0 size-[18px]"/>
            <FlowInput field="password" label="Password" initial="••••••••••" className="[word-break:break-word] font-medium leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap"/>
            <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[22px] relative shrink-0 w-[2px]" data-node-id="177:583" data-name="Rectangle"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="177:584" data-name="Frame"/>
            <IconEye className="relative shrink-0 size-[18px]"/>
          </div>
        </div>
        <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="177:588" data-name="Frame">
          <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-brand,#323d86)] whitespace-nowrap" data-node-id="177:589" data-ui-type="label"><FlowText text="&#xA;            Forgot password?&#xA;          "/></p>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="177:590" data-name="Spacer"/>
      <div className="content-stretch flex flex-col gap-[10px] items-center overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="177:591" data-name="CTA">
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="177:592" data-name="Button · Sign in" data-ui-button="primary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="177:593" data-ui-type="body-strong"><FlowText text="&#xA;            Sign in&#xA;          "/></p>
        </a>
        <a className="border border-[var(--color-border-strong,#c9c6d4)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="177:594" data-name="Button · Use a one-time code instead" data-ui-button="text">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left whitespace-nowrap" data-node-id="177:595" data-ui-type="body-strong"><FlowText text="&#xA;            Use a one-time code instead&#xA;          "/></p>
        </a>
        <div className="h-[6px] relative shrink-0 w-[10px]" data-node-id="177:596" data-name="Gap"/>
        <div className="[word-break:break-word] content-stretch flex gap-[4px] items-start leading-[18px] overflow-clip relative shrink-0 text-[13px] whitespace-nowrap" data-node-id="177:597" data-name="Frame">
          <p className="font-medium relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="177:598"><FlowText text="&#xA;            New here?&#xA;          "/></p>
          <p className="font-bold relative shrink-0 text-[color:var(--color-text-brand,#323d86)]" data-node-id="177:599"><FlowText text="&#xA;            Join as ambassador&#xA;          "/></p>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="177:600" data-name="Home Indicator"/>
    </div>);
}
