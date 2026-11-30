import { FlowText } from "../flow-runtime";
import { FlowOtp } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgWiFi = "/app/v3/assets/bd06e3ac-56d1-4c63-9327-f498e6aa9210.svg";
const imgIconChevronLeft = "/app/v3/assets/55514c06-e3eb-4d0f-8415-d320d2ab2e93.svg";
const imgFrame = "/app/v3/assets/2ad2fb51-3885-4c75-ad0c-70b03fa9f9ce.svg";
const imgIconX = "/app/v3/assets/ec953c40-d9b2-4b7e-b0ea-88001724efd0.svg";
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
export default function JoinVerifyCode() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="177:327" data-name="Join · Verify code">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="177:346" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="177:347" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="177:348" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="flex-[1_0_0] h-[100px] min-w-px relative" data-node-id="177:350" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="177:351" data-name="Title">
        <div className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:352" data-name="Steps">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="177:353" data-name="Rectangle"/>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="177:354" data-name="Rectangle"/>
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="177:355" data-name="Rectangle"/>
        </div>
        <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="177:356" data-ui-type="overline"><FlowText text="&#xA;          STEP 2 OF 3&#xA;        "/></p>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="177:357" data-name="Gap"/>
        <p className="[word-break:break-word] font-extrabold leading-[34px] min-w-full relative shrink-0 text-[28px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.7px] w-[min-content]" data-node-id="177:358" data-ui-type="h1"><FlowText text="&#xA;          Enter the 6-digit code&#xA;        "/></p>
        <div className="[word-break:break-word] content-stretch flex gap-[6px] items-start leading-[21px] overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="177:359" data-name="Frame">
          <p className="font-normal relative shrink-0 text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="177:360"><FlowText text="&#xA;            Sent to +880 1712 345 678&#xA;          "/></p>
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-brand,#323d86)]" data-node-id="177:361"><FlowText text="&#xA;            Change&#xA;          "/></p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[18px] items-start overflow-clip pt-[28px] px-[20px] relative shrink-0 w-full" data-node-id="177:362" data-name="Code">
        <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:363" data-name="OTP"><FlowOtp /></div>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="177:375" data-name="Frame">
          <div className="relative shrink-0 size-[16px]" data-node-id="177:376" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame}/>
          </div>
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="177:379" data-ui-type="label"><FlowText text="&#xA;            Resend code in 0:24&#xA;          "/></p>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="177:380" data-name="Spacer"/>
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[16px] px-[20px] relative shrink-0 w-full" data-node-id="177:381" data-name="CTA">
        <a className="bg-[var(--color-bg-brand,rgba(40,50,112,0.35))] content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="177:382" data-name="Button · Verify" data-ui-button="primary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="177:383" data-ui-type="body-strong"><FlowText text="&#xA;            Verify&#xA;          "/></p>
        </a>
      </div>
      <div className="bg-[#d1d5db] content-stretch flex flex-col gap-[7px] items-start overflow-clip pb-[44px] pt-[8px] px-[6px] relative shrink-0 w-full" data-node-id="177:384" data-name="Keypad">
        <div className="content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:385" data-name="Frame">
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:386" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[30px] relative shrink-0 text-[25px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px] whitespace-nowrap" data-node-id="177:387" data-ui-type="h1">
              1
            </p>
          </div>
          <div className="[word-break:break-word] bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="177:388" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:389" data-ui-type="h1">
              2
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:390" data-ui-type="overline"><FlowText text="&#xA;              ABC&#xA;            "/></p>
          </div>
          <div className="[word-break:break-word] bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="177:391" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:392" data-ui-type="h1">
              3
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:393" data-ui-type="overline"><FlowText text="&#xA;              DEF&#xA;            "/></p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] w-full whitespace-nowrap" data-node-id="177:394" data-name="Frame">
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:395" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:396" data-ui-type="h1">
              4
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:397" data-ui-type="overline"><FlowText text="&#xA;              GHI&#xA;            "/></p>
          </div>
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:398" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:399" data-ui-type="h1">
              5
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:400" data-ui-type="overline"><FlowText text="&#xA;              JKL&#xA;            "/></p>
          </div>
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:401" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:402" data-ui-type="h1">
              6
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:403" data-ui-type="overline"><FlowText text="&#xA;              MNO&#xA;            "/></p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] w-full whitespace-nowrap" data-node-id="177:404" data-name="Frame">
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:405" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:406" data-ui-type="h1">
              7
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:407" data-ui-type="overline"><FlowText text="&#xA;              PQRS&#xA;            "/></p>
          </div>
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:408" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:409" data-ui-type="h1">
              8
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:410" data-ui-type="overline"><FlowText text="&#xA;              TUV&#xA;            "/></p>
          </div>
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:411" data-name="Frame">
            <p className="font-normal leading-[30px] mb-[-3px] relative shrink-0 text-[25px] tracking-[-0.2px]" data-node-id="177:412" data-ui-type="h1">
              9
            </p>
            <p className="font-semibold leading-[11px] relative shrink-0 text-[9px] tracking-[1.08px] uppercase" data-node-id="177:413" data-ui-type="overline"><FlowText text="&#xA;              WXYZ&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:414" data-name="Frame">
          <div className="flex-[1_0_0] h-[46px] min-w-px relative rounded-[6px]" data-node-id="177:415" data-name="Frame"/>
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.28)]" data-node-id="177:416" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[30px] relative shrink-0 text-[25px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px] whitespace-nowrap" data-node-id="177:417" data-ui-type="h1">
              0
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col h-[46px] items-center justify-center min-w-px overflow-clip relative rounded-[6px]" data-node-id="177:418" data-name="Frame">
            <div className="relative shrink-0 size-[22px]" data-node-id="177:419" data-name="Icon/x">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="177:421" data-name="Home Indicator"/>
    </div>);
}
