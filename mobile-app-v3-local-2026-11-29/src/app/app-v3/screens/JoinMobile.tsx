import { FlowText } from "../flow-runtime";
import { FlowInput } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconLock = "/app/v3/assets/c05de1e3-d052-4343-9b9c-82dc1034712f.svg";
const imgWiFi = "/app/v3/assets/87bb2131-3515-415a-a4ca-a08fcc2ca623.svg";
const imgIconChevronLeft = "/app/v3/assets/6234003c-3ace-41e0-beca-285ee0beffd0.svg";
const imgIconArrowRight = "/app/v3/assets/f5e49aae-d75b-4014-985f-44a672cff6b6.svg";
const imgIconX = "/app/v3/assets/ab3bf093-6825-4739-bdf9-022e4eb59ab9.svg";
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
export default function JoinMobileNumber() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="177:236" data-name="Join · Mobile number">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="177:255" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="177:256" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="177:257" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="flex-[1_0_0] h-[100px] min-w-px relative" data-node-id="177:259" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="177:260" data-name="Title">
        <div className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:261" data-name="Steps">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="177:262" data-name="Rectangle"/>
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="177:263" data-name="Rectangle"/>
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="177:264" data-name="Rectangle"/>
        </div>
        <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="177:265" data-ui-type="overline"><FlowText text="&#xA;          STEP 1 OF 3&#xA;        "/></p>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="177:266" data-name="Gap"/>
        <p className="[word-break:break-word] font-extrabold leading-[34px] min-w-full relative shrink-0 text-[28px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.7px] w-[min-content]" data-node-id="177:267" data-ui-type="h1"><FlowText text="&#xA;          What’s your mobile number?&#xA;        "/></p>
        <p className="[word-break:break-word] font-normal leading-[21px] min-w-full relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="177:268" data-ui-type="body"><FlowText text="&#xA;          We’ll text a 6-digit code to confirm it’s you.&#xA;        "/></p>
      </div>
      <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pt-[28px] px-[20px] relative shrink-0 w-full" data-node-id="177:269" data-name="Form">
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:270" data-name="Field · Mobile number">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="177:271" data-ui-type="label"><FlowText text="&#xA;            Mobile number&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border-[1.5px] border-[var(--color-border-brand,#3e4a9c)] border-solid content-stretch flex gap-[12px] h-[56px] items-center overflow-clip px-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="177:272" data-name="Frame" data-ui-surface="card">
            <p className="[word-break:break-word] font-bold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="177:273" data-ui-type="body-strong">
              +880
            </p>
            <div className="bg-[var(--color-border-default,#e5e2eb)] h-[22px] relative shrink-0 w-px" data-node-id="177:274" data-name="Rectangle"/>
            <FlowInput field="mobile" label="Mobile number" initial="1712 345 678" className="[word-break:break-word] font-semibold leading-[24px] relative shrink-0 text-[19px] text-[color:var(--color-text-primary,#1a1832)] tracking-[0.19px] whitespace-nowrap"/>
            <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[22px] relative shrink-0 w-[2px]" data-node-id="177:276" data-name="Rectangle"/>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="177:277" data-name="Frame"/>
          </div>
        </div>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="177:278" data-name="Frame">
          <IconLock className="relative shrink-0 size-[14px]"/>
          <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[17px] min-w-px relative text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="177:282" data-ui-type="caption"><FlowText text="&#xA;            Only your BHE Uni advisor can see your number.&#xA;          "/></p>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="177:283" data-name="Spacer"/>
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[16px] px-[20px] relative shrink-0 w-full" data-node-id="177:284" data-name="CTA">
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex gap-[8px] items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="177:285" data-name="Button · Send code" data-ui-button="primary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="177:286" data-ui-type="body-strong"><FlowText text="&#xA;            Send code&#xA;          "/></p>
          <div className="relative shrink-0 size-[18px]" data-node-id="177:287" data-name="Icon/arrow-right">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrowRight}/>
          </div>
        </a>
      </div>
      <div className="bg-[#d1d5db] content-stretch flex flex-col gap-[7px] items-start overflow-clip pb-[44px] pt-[8px] px-[6px] relative shrink-0 w-full" data-node-id="177:289" data-name="Keypad">
        <div className="content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:290" data-name="Frame">
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:291" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[30px] relative shrink-0 text-[25px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px] whitespace-nowrap" data-node-id="177:292" data-ui-type="h1">
              1
            </p>
          </div>
          <div className="[word-break:break-word] bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="177:293" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:294" data-ui-type="h1">
              2
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:295" data-ui-type="overline"><FlowText text="&#xA;              ABC&#xA;            "/></p>
          </div>
          <div className="[word-break:break-word] bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="177:296" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:297" data-ui-type="h1">
              3
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:298" data-ui-type="overline"><FlowText text="&#xA;              DEF&#xA;            "/></p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] w-full whitespace-nowrap" data-node-id="177:299" data-name="Frame">
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:300" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:301" data-ui-type="h1">
              4
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:302" data-ui-type="overline"><FlowText text="&#xA;              GHI&#xA;            "/></p>
          </div>
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:303" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:304" data-ui-type="h1">
              5
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:305" data-ui-type="overline"><FlowText text="&#xA;              JKL&#xA;            "/></p>
          </div>
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:306" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:307" data-ui-type="h1">
              6
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:308" data-ui-type="overline"><FlowText text="&#xA;              MNO&#xA;            "/></p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] w-full whitespace-nowrap" data-node-id="177:309" data-name="Frame">
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:310" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:311" data-ui-type="h1">
              7
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:312" data-ui-type="overline"><FlowText text="&#xA;              PQRS&#xA;            "/></p>
          </div>
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:313" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:314" data-ui-type="h1">
              8
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:315" data-ui-type="overline"><FlowText text="&#xA;              TUV&#xA;            "/></p>
          </div>
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:316" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:317" data-ui-type="h1">
              9
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:318" data-ui-type="overline"><FlowText text="&#xA;              WXYZ&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:319" data-name="Frame">
          <div className="flex-[1_0_0] h-[46px] min-w-px relative rounded-[6px]" data-node-id="177:320" data-name="Frame"/>
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:321" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[30px] relative shrink-0 text-[25px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px] whitespace-nowrap" data-node-id="177:322" data-ui-type="h1">
              0
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px]" data-node-id="177:323" data-name="Frame">
            <div className="relative shrink-0 size-[22px]" data-node-id="177:324" data-name="Icon/x">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="177:326" data-name="Home Indicator"/>
    </div>);
}
