import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconUser = "/app/v3/assets/613fa52e-7fa5-4e06-93d8-805e0bdf1eed.svg";
const imgWiFi = "/app/v3/assets/d7725df8-5464-4c58-a2b1-19e65b7a6e00.svg";
const imgIconX = "/app/v3/assets/92d7986e-38bc-4865-818e-89d46d4a8a6f.svg";
const imgIconAlert = "/app/v3/assets/fde7c46c-174b-4f56-ad0a-a6261bb6f44d.svg";
const imgIconCheck = "/app/v3/assets/e52f680f-f30a-4197-b11e-4384af3e477e.svg";
const imgIconX1 = "/app/v3/assets/7472a713-7464-4546-a33a-c9a4b4911ae6.svg";
const imgIconBank = "/app/v3/assets/530ac4f8-d955-43ea-bed4-4f071c58850f.svg";
const imgIconPhone = "/app/v3/assets/17769f41-3cf9-4bfc-a495-5be75b70691c.svg";
function IconUser({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:25" data-name="Icon/user">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUser}/>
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
export default function RequestDeclined() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="210:1443" data-name="Request · Declined">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="210:1462" data-name="Header">
        <a className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="210:1463" data-name="Close">
          <div className="relative shrink-0 size-[20px]" data-node-id="210:1464" data-name="Icon/x">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
          </div>
        </a>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="210:1466" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1467" data-ui-type="body-strong"><FlowText text="&#xA;            Payout request&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="210:1468" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip px-[20px] py-[22px] relative shrink-0 w-full" data-node-id="210:1469" data-name="Status">
        <div className="bg-[var(--color-bg-danger,#fdecec)] content-stretch flex items-center justify-center overflow-clip relative rounded-[34px] shrink-0 size-[68px]" data-node-id="210:1470" data-name="Frame">
          <div className="relative shrink-0 size-[30px]" data-node-id="210:1471" data-name="Icon/alert">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconAlert}/>
          </div>
        </div>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="210:1474" data-name="Gap"/>
        <p className="[word-break:break-word] font-extrabold leading-[29px] min-w-full relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] text-center tracking-[-0.6px] w-[min-content]" data-node-id="210:1475" data-ui-type="h1"><FlowText text="&#xA;          Payout request declined&#xA;        "/></p>
        <p className="[word-break:break-word] font-normal leading-[0] min-w-full relative shrink-0 text-[0px] text-[color:var(--color-text-secondary,#6b6882)] text-center w-[min-content]" data-node-id="210:1476" data-ui-type="amount">
          <span className="leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[21px] text-[14px]"><FlowText text="2,000 is back in your available balance." amount/></span>
        </p>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="210:1477" data-name="Tracker">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1478" data-name="Hairline"/>
        <div className="h-[18px] relative shrink-0 w-[10px]" data-node-id="210:1479" data-name="Gap"/>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1480" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0" data-node-id="210:1481" data-name="Frame">
            <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[22px]" data-node-id="210:1482" data-name="Frame">
              <div className="relative shrink-0 size-[12px]" data-node-id="210:1483" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="bg-[var(--color-icon-success,#15803d)] flex-[1_0_0] min-h-px relative w-[2px]" data-node-id="210:1485" data-name="Rectangle"/>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-[20px] relative" data-node-id="210:1486" data-name="Frame">
            <div className="[word-break:break-word] content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1487" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="210:1488" data-ui-type="body-strong"><FlowText text="&#xA;                Requested&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="210:1489" data-ui-type="caption"><FlowText text="&#xA;                10 Dec, 11:32 AM&#xA;              "/></p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1490" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0" data-node-id="210:1491" data-name="Frame">
            <div className="bg-[var(--color-icon-danger,#c62828)] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[22px]" data-node-id="210:1492" data-name="Frame">
              <div className="relative shrink-0 size-[12px]" data-node-id="210:1493" data-name="Icon/x">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX1}/>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="210:1495" data-name="Frame">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1496" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="210:1497" data-ui-type="body-strong"><FlowText text="&#xA;                Declined&#xA;              "/></p>
              <p className="font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-danger,#c62828)] whitespace-nowrap" data-node-id="210:1498" data-ui-type="caption"><FlowText text="&#xA;                2:10 PM&#xA;              "/></p>
            </div>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="210:1499" data-ui-type="caption"><FlowText text="&#xA;              Bank account name “N. Jahan Mim” doesn’t match your profile name.&#xA;            "/></p>
          </div>
        </div>
        <div className="h-[16px] relative shrink-0 w-[10px]" data-node-id="210:1500" data-name="Gap"/>
        <div className="content-stretch flex gap-[8px] items-start overflow-clip pt-[4px] relative shrink-0 w-full" data-node-id="210:1501" data-name="Frame">
          <IconUser className="relative shrink-0 size-[14px]"/>
          <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="210:1505" data-ui-type="caption"><FlowText text="&#xA;            Reviewed by Farzana Akter, Finance&#xA;          "/></p>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="210:1506" data-name="Spacer"/>
      <div className="content-stretch cursor-pointer flex flex-col gap-[8px] items-start overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="210:1507" data-name="CTA">
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="210:1508" data-name="Button · Update bank account" data-ui-button="primary">
          <div className="relative shrink-0 size-[18px]" data-node-id="210:1509" data-name="Icon/bank">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBank}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="210:1512" data-ui-type="body-strong"><FlowText text="&#xA;            Update bank account&#xA;          "/></p>
        </a>
        <a className="border border-[var(--color-border-strong,#c9c6d4)] border-solid content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="210:1513" data-name="Button · Send to bKash instead" data-ui-button="primary">
          <div className="relative shrink-0 size-[18px]" data-node-id="210:1514" data-name="Icon/phone">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left whitespace-nowrap" data-node-id="210:1517" data-ui-type="body-strong"><FlowText text="&#xA;            Send to bKash instead&#xA;          "/></p>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="210:1518" data-name="Home Indicator"/>
    </div>);
}
