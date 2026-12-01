import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgWiFi = "/app/v3/assets/ca236e11-ff0a-4fa7-8b7c-d618c3a24188.svg";
const imgIconX = "/app/v3/assets/0fb867ae-ac6c-4b36-ab43-3e2fddeab9e0.svg";
const imgIconClock = "/app/v3/assets/d13f6b5b-3738-4874-a2ed-12d503c69dac.svg";
const imgIconCheck = "/app/v3/assets/c358aa88-2a6b-48f3-a7be-bf485306ab88.svg";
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
export default function VerifyLeadInReview() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="207:1099" data-name="Verify lead · In review">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="207:1118" data-name="Header">
        <a className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="207:1119" data-name="Close">
          <div className="relative shrink-0 size-[20px]" data-node-id="207:1120" data-name="Icon/x">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
          </div>
        </a>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="207:1122" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:1123" data-ui-type="body-strong"><FlowText text="&#xA;            Lead verification&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="207:1124" data-name="Frame"/>
      </div>
      <a className="content-stretch cursor-pointer flex flex-col gap-[10px] items-center overflow-clip pb-[26px] pt-[28px] px-[20px] relative shrink-0 w-full" data-node-id="207:1125" data-name="Status">
        <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex items-center justify-center overflow-clip relative rounded-[36px] shadow-[0px_0px_0px_12px_rgba(234,109,40,0.14)] shrink-0 size-[72px]" data-node-id="207:1126" data-name="Frame">
          <div className="relative shrink-0 size-[32px]" data-node-id="207:1127" data-name="Icon/clock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock}/>
          </div>
        </div>
        <div className="h-[6px] relative shrink-0 w-[10px]" data-node-id="207:1130" data-name="Gap"/>
        <p className="[word-break:break-word] font-extrabold leading-[29px] min-w-full relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] text-center tracking-[-0.6px] w-[min-content]" data-node-id="207:1131" data-ui-type="h1"><FlowText text="&#xA;          Arif’s documents are with an advisor&#xA;        "/></p>
        <p className="[word-break:break-word] font-normal leading-[21px] min-w-full relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] text-center w-[min-content]" data-node-id="207:1132" data-ui-type="body"><FlowText text="&#xA;          Most leads are checked within 48 hours. We’ll notify you either way.&#xA;        "/></p>
      </a>
      <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="207:1133" data-name="Tracker">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="207:1134" data-name="Hairline"/>
        <div className="h-[18px] relative shrink-0 w-[10px]" data-node-id="207:1135" data-name="Gap"/>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="207:1136" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0" data-node-id="207:1137" data-name="Frame">
            <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[22px]" data-node-id="207:1138" data-name="Frame">
              <div className="relative shrink-0 size-[12px]" data-node-id="207:1139" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="bg-[var(--color-icon-success,#15803d)] flex-[1_0_0] min-h-px relative w-[2px]" data-node-id="207:1141" data-name="Rectangle"/>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pb-[24px] relative text-left" data-node-id="207:1142" data-name="Frame">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="207:1143" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="207:1144" data-ui-type="body-strong"><FlowText text="&#xA;                Submitted&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="207:1145" data-ui-type="caption"><FlowText text="&#xA;                10 Dec, 9:30 AM&#xA;              "/></p>
            </div>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="207:1146" data-ui-type="caption"><FlowText text="&#xA;              5 items: transcript, passport, IELTS, SMS, study plan&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="207:1147" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0" data-node-id="207:1148" data-name="Frame">
            <div className="bg-[var(--color-bg-accent,#ea6d28)] relative rounded-[11px] shadow-[0px_0px_0px_5px_rgba(234,109,40,0.25)] shrink-0 size-[22px]" data-node-id="207:1149" data-name="Frame"/>
            <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] min-h-px relative w-[2px]" data-node-id="207:1150" data-name="Rectangle"/>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pb-[24px] relative text-left" data-node-id="207:1151" data-name="Frame">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="207:1152" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="207:1153" data-ui-type="body-strong"><FlowText text="&#xA;                Advisor review&#xA;              "/></p>
              <p className="font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#ea6d28)] whitespace-nowrap" data-node-id="207:1154" data-ui-type="caption"><FlowText text="&#xA;                In progress&#xA;              "/></p>
            </div>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="207:1155" data-ui-type="caption"><FlowText text="&#xA;              Advisor: Tanvir Ahmed&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="207:1156" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0" data-node-id="207:1157" data-name="Frame">
            <div className="bg-[var(--color-bg-page,#faf8f6)] border-[1.5px] border-[var(--color-border-strong,#c9c6d4)] border-solid relative rounded-[11px] shrink-0 size-[22px]" data-node-id="207:1158" data-name="Frame"/>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative text-left" data-node-id="207:1159" data-name="Frame">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)] w-full" data-node-id="207:1160" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px]" data-node-id="207:1161" data-ui-type="body-strong"><FlowText text="&#xA;                Verified as potential&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] whitespace-nowrap" data-node-id="207:1162" data-ui-type="caption"><FlowText text="&#xA;                Expected by 12 Dec&#xA;              "/></p>
            </div>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="207:1163" data-ui-type="caption">
              <span className="leading-[17px] text-[12px]">+</span>
              <span className="leading-[17px] text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="leading-[17px] text-[12px]"><FlowText text="300 to your wallet"/></span>
            </p>
          </div>
        </div>
      </a>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="207:1164" data-name="Spacer"/>
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="207:1165" data-name="CTA">
        <a className="border border-[var(--color-border-strong,#c9c6d4)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="207:1166" data-name="Button · Back to referrals" data-ui-button="secondary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left whitespace-nowrap" data-node-id="207:1167" data-ui-type="body-strong"><FlowText text="&#xA;            Back to referrals&#xA;          "/></p>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="207:1168" data-name="Home Indicator"/>
    </div>);
}
