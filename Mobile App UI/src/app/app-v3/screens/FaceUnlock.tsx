import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgWiFi = "/app/v3/assets/9a82bfc0-05ca-4c9d-9dcd-33aabca543c2.svg";
const imgFaceId = "/app/v3/assets/867b5db6-21dd-477b-a547-eeefc577d50c.svg";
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
export default function UnlockFaceId() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="177:491" data-name="Unlock · Face ID">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px overflow-clip px-[20px] relative w-full" data-node-id="177:510" data-name="Body">
        <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="177:511" data-name="Spacer"/>
        <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[36px] shrink-0 size-[72px]" data-node-id="177:512" data-name="Frame">
          <p className="[word-break:break-word] font-bold leading-[26px] relative shrink-0 text-[20px] text-[color:var(--color-text-brand,#323d86)] tracking-[-0.2px] whitespace-nowrap" data-node-id="177:513" data-ui-type="h2"><FlowText text="&#xA;            NJ&#xA;          "/></p>
        </div>
        <div className="h-[16px] relative shrink-0 w-[10px]" data-node-id="177:514" data-name="Gap"/>
        <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="177:515" data-ui-type="label"><FlowText text="&#xA;          Welcome back&#xA;        "/></p>
        <p className="[word-break:break-word] font-extrabold leading-[32px] relative shrink-0 text-[26px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.52px] whitespace-nowrap" data-node-id="177:516" data-ui-type="h1"><FlowText text="&#xA;          Nusrat Jahan&#xA;        "/></p>
        <div className="h-[56px] relative shrink-0 w-[10px]" data-node-id="177:517" data-name="Gap"/>
        <div className="relative shrink-0 size-[132px]" data-node-id="177:518" data-name="Face ID">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaceId}/>
        </div>
        <div className="h-[24px] relative shrink-0 w-[10px]" data-node-id="177:530" data-name="Gap"/>
        <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="177:531" data-ui-type="body"><FlowText text="&#xA;          Look at your phone to unlock&#xA;        "/></p>
        <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="177:532" data-name="Spacer"/>
        <button type="button" data-flow-action="unlock" data-ui-button="secondary" className="relative shrink-0 w-full mb-[12px]">Not now</button>
        <a className="content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0" data-node-id="177:533" data-name="Button · Use password instead" data-ui-button="text">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-brand,#323d86)] text-left whitespace-nowrap" data-node-id="177:534" data-ui-type="body-strong"><FlowText text="&#xA;            Use password instead&#xA;          "/></p>
        </a>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="177:535" data-name="Gap"/>
        <div className="[word-break:break-word] content-stretch flex gap-[4px] items-start leading-[18px] overflow-clip relative shrink-0 text-[13px] whitespace-nowrap" data-node-id="177:536" data-name="Frame">
          <p className="font-medium relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="177:537"><FlowText text="&#xA;            Not Nusrat?&#xA;          "/></p>
          <p className="font-bold relative shrink-0 text-[color:var(--color-text-brand,#323d86)]" data-node-id="177:538"><FlowText text="&#xA;            Switch account&#xA;          "/></p>
        </div>
        <div className="h-[40px] relative shrink-0 w-[10px]" data-node-id="177:539" data-name="Gap"/>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="177:540" data-name="Home Indicator"/>
    </div>);
}
