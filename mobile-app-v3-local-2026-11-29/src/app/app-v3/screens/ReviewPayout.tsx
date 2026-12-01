import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconInfo = "/app/v3/assets/a129b775-b9b7-45ac-b21f-f6e0decd7e51.svg";
const imgWiFi = "/app/v3/assets/c793c41f-2f11-49f6-bf29-71a9b3317208.svg";
const imgIconChevronLeft = "/app/v3/assets/de688ffb-6667-41d5-a5e8-033c8e80e55d.svg";
const imgIconPhone = "/app/v3/assets/0d385964-7114-4778-a6b5-2a568274e4fd.svg";
const imgIconFaceId = "/app/v3/assets/58f2345f-cff7-49bd-a621-bb45fec20eb4.svg";
function IconInfo({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:131" data-name="Icon/info">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconInfo}/>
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
export default function ReviewRequest() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="210:1186" data-name="Review request">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="210:1205" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="210:1206" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="210:1207" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="210:1209" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1210" data-ui-type="body-strong"><FlowText text="&#xA;            Review&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="210:1211" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[6px] items-center overflow-clip pb-[26px] pt-[24px] px-[20px] relative shrink-0 w-full" data-node-id="210:1212" data-name="Summary">
        <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="210:1213" data-ui-type="label"><FlowText text="&#xA;          You’re requesting&#xA;        "/></p>
        <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[56px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-2.24px] whitespace-nowrap" data-node-id="210:1214" data-ui-type="amount">
          <span className="font-bold leading-[64px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[64px]"><FlowText text="2,000" amount/></span>
        </p>
        <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[8px] items-center overflow-clip pl-[6px] pr-[14px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="210:1215" data-name="Frame">
          <div className="bg-[var(--color-bg-bkash,#e2136e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[26px]" data-node-id="210:1216" data-name="Frame">
            <div className="relative shrink-0 size-[12px]" data-node-id="210:1217" data-name="Icon/phone">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
            </div>
          </div>
          <p className="[word-break:break-word] font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1220" data-ui-type="label"><FlowText text="&#xA;            bKash · Nusrat Jahan&#xA;          " amount/></p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="210:1221" data-name="Details">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1222" data-name="Hairline"/>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center leading-[21px] overflow-clip py-[12px] relative shrink-0 text-[14px] w-full" data-node-id="210:1223" data-name="Frame">
          <p className="flex-[1_0_0] font-normal min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="210:1224"><FlowText text="&#xA;            Account&#xA;          "/></p>
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1225">
            01712-•••678
          </p>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1226" data-name="Hairline"/>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center leading-[21px] overflow-clip py-[12px] relative shrink-0 text-[14px] w-full" data-node-id="210:1227" data-name="Frame">
          <p className="flex-[1_0_0] font-normal min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="210:1228"><FlowText text="&#xA;            Sent by&#xA;          "/></p>
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1229"><FlowText text="&#xA;            BHE Uni Finance team&#xA;          "/></p>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1230" data-name="Hairline"/>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center leading-[21px] overflow-clip py-[12px] relative shrink-0 text-[14px] w-full" data-node-id="210:1231" data-name="Frame">
          <p className="flex-[1_0_0] font-normal min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="210:1232"><FlowText text="&#xA;            Expected&#xA;          "/></p>
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1233"><FlowText text="&#xA;            Within 2 working days&#xA;          "/></p>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1234" data-name="Hairline"/>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center leading-[21px] overflow-clip py-[12px] relative shrink-0 text-[14px] w-full" data-node-id="210:1235" data-name="Frame">
          <p className="flex-[1_0_0] font-normal min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="210:1236"><FlowText text="&#xA;            Request ID&#xA;          "/></p>
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1237"><FlowText text="&#xA;            REQ-10582&#xA;          "/></p>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1238" data-name="Hairline"/>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center leading-[21px] overflow-clip py-[12px] relative shrink-0 text-[14px] w-full" data-node-id="210:1239" data-name="Frame">
          <p className="flex-[1_0_0] font-normal min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="210:1240"><FlowText text="&#xA;            Fee&#xA;          "/></p>
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1241"><FlowText text="&#xA;            Free&#xA;          "/></p>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1242" data-name="Hairline"/>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center overflow-clip py-[12px] relative shrink-0 text-[14px] w-full" data-node-id="210:1243" data-name="Frame">
          <p className="flex-[1_0_0] font-normal leading-[21px] min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="210:1244"><FlowText text="&#xA;            You’ll receive&#xA;          "/></p>
          <p className="font-extrabold leading-[0] relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1245">
            <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
              ৳
            </span>
            <span className="leading-[21px]"><FlowText text="2,000" amount/></span>
          </p>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1246" data-name="Hairline"/>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="210:1247" data-name="Spacer"/>
      <div className="content-stretch flex flex-col gap-[12px] items-center overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="210:1248" data-name="CTA">
        <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1249" data-name="Frame">
          <IconInfo className="relative shrink-0 size-[14px]"/>
          <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[17px] min-w-px relative text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="210:1253" data-ui-type="caption">
            <span className="leading-[17px] text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
              ৳
            </span>
            <span className="leading-[17px] text-[12px]"><FlowText text="2,000 is held from your balance until finance approves or declines." amount/></span>
          </p>
        </div>
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex gap-[8px] items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="210:1254" data-name="Button · Send request" data-ui-button="primary">
          <div className="relative shrink-0 size-[18px]" data-node-id="210:1255" data-name="Icon/face-id">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFaceId}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="210:1264" data-ui-type="body-strong"><FlowText text="&#xA;            Send request&#xA;          "/></p>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="210:1265" data-name="Home Indicator"/>
    </div>);
}
