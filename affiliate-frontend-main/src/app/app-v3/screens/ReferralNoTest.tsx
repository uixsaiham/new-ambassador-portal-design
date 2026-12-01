import { FlowText, FlowInput } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconLock = "/app/v3/assets/d96b66da-06f3-4848-b97b-bd436f8d1dd3.svg";
const imgIconChevronDown = "/app/v3/assets/ae240eb4-00d4-414a-8358-36a44ea6ba72.svg";
const imgIconX = "/app/v3/assets/5172ad6c-94f9-49bf-9d31-1efeeb638381.svg";
const imgWiFi = "/app/v3/assets/ce4a926d-a6d9-4a18-84fe-29ee2eb580cd.svg";
const imgIconChevronLeft = "/app/v3/assets/82eaf3e0-a97f-46d8-8b88-549e2db04198.svg";
const imgIconFileAlert = "/app/v3/assets/a47fd2c8-febd-42b7-ac24-65487613f9a7.svg";
const imgIconCheck = "/app/v3/assets/97c633ea-53ee-4708-907f-dea4dcdb199c.svg";
const imgIconInfo = "/app/v3/assets/beeb15be-6bc5-4a57-b346-a34b1c9b5fb6.svg";
function IconLock({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:123" data-name="Icon/lock">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock}/>
    </div>);
}
function IconChevronDown({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:71" data-name="Icon/chevron-down">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronDown}/>
    </div>);
}
function IconX({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:80" data-name="Icon/x">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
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
export default function AddReferralDocumentsNoTest() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start pb-[140px] relative size-full" data-node-id="227:1431" data-name="Add referral · Documents (no test)">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="227:1450" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="227:1451" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="227:1452" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="227:1454" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1455" data-ui-type="body-strong"><FlowText text="&#xA;            New referral&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="227:1456" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="227:1457" data-name="Title">
        <div className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="227:1458" data-name="Steps">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="227:1459" data-name="Rectangle"/>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="227:1460" data-name="Rectangle"/>
        </div>
        <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="227:1461" data-ui-type="overline"><FlowText text="&#xA;          STEP 2 OF 2 · DOCUMENTS&#xA;        "/></p>
        <p className="[word-break:break-word] font-extrabold leading-[34px] min-w-full relative shrink-0 text-[28px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.7px] w-[min-content]" data-node-id="227:1462" data-ui-type="h1"><FlowText text="&#xA;          Add Arif’s certificates&#xA;        "/></p>
        <p className="[word-break:break-word] font-normal leading-[0] min-w-full relative shrink-0 text-[0px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="227:1463" data-ui-type="amount">
          <span className="leading-[21px] text-[14px]"><FlowText text="These help an advisor verify Arif as a potential student — that’s when you earn "/></span>
          <span className="leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[21px] text-[14px]">300.</span>
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pt-[24px] px-[20px] relative shrink-0 w-full" data-node-id="227:1464" data-name="Form">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="227:1465" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1466" data-ui-type="body-strong"><FlowText text="&#xA;            SSC certificate&#xA;          "/></p>
          <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="227:1467" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#ea6d28)] whitespace-nowrap" data-node-id="227:1468" data-ui-type="caption"><FlowText text="&#xA;              Required&#xA;            "/></p>
          </div>
        </div>
        <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[10px] pr-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="227:1469" data-name="File · SSC_Certificate_Arif.pdf" data-ui-surface="card">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[36px]" data-node-id="227:1470" data-name="Frame">
            <div className="relative shrink-0 size-[16px]" data-node-id="227:1471" data-name="Icon/file-alert">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative" data-node-id="227:1474" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1475" data-ui-type="label"><FlowText text="&#xA;              SSC_Certificate_Arif.pdf&#xA;            "/></p>
            <div className="content-stretch flex gap-[5px] items-center overflow-clip relative shrink-0" data-node-id="227:1476" data-name="Frame">
              <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[14px]" data-node-id="227:1477" data-name="Frame">
                <div className="relative shrink-0 size-[9px]" data-node-id="227:1478" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
                </div>
              </div>
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="227:1480" data-ui-type="caption"><FlowText text="&#xA;                980 KB · uploaded&#xA;              "/></p>
            </div>
          </div>
          <IconX className="relative shrink-0 size-[18px]"/>
        </div>
        <div className="h-[6px] relative shrink-0 w-[10px]" data-node-id="227:1483" data-name="Frame"/>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="227:1484" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1485" data-ui-type="body-strong"><FlowText text="&#xA;            HSC certificate&#xA;          "/></p>
          <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="227:1486" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#ea6d28)] whitespace-nowrap" data-node-id="227:1487" data-ui-type="caption"><FlowText text="&#xA;              Required&#xA;            "/></p>
          </div>
        </div>
        <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[10px] pr-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="227:1488" data-name="File · HSC_Certificate_Arif.pdf" data-ui-surface="card">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[36px]" data-node-id="227:1489" data-name="Frame">
            <div className="relative shrink-0 size-[16px]" data-node-id="227:1490" data-name="Icon/file-alert">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative" data-node-id="227:1493" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1494" data-ui-type="label"><FlowText text="&#xA;              HSC_Certificate_Arif.pdf&#xA;            "/></p>
            <div className="content-stretch flex gap-[5px] items-center overflow-clip relative shrink-0" data-node-id="227:1495" data-name="Frame">
              <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[14px]" data-node-id="227:1496" data-name="Frame">
                <div className="relative shrink-0 size-[9px]" data-node-id="227:1497" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
                </div>
              </div>
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="227:1499" data-ui-type="caption"><FlowText text="&#xA;                1.2 MB · uploaded&#xA;              "/></p>
            </div>
          </div>
          <IconX className="relative shrink-0 size-[18px]"/>
        </div>
        <div className="relative shrink-0 size-[10px]" data-node-id="227:1502" data-name="Frame"/>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="227:1503" data-name="Rectangle"/>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="227:1504" data-name="Frame"/>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="227:1505" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1506" data-ui-type="body-strong"><FlowText text="&#xA;            English test&#xA;          "/></p>
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="227:1507" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="227:1508" data-ui-type="caption"><FlowText text="&#xA;              Optional&#xA;            "/></p>
          </div>
        </div>
        <a className="content-stretch cursor-pointer flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="227:1509" data-name="Select · Has Arif taken an English test?">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] text-left whitespace-nowrap" data-node-id="227:1510" data-ui-type="label"><FlowText text="&#xA;            Has Arif taken an English test?&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[10px] h-[52px] items-center overflow-clip pl-[16px] pr-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="227:1511" data-name="Field">
            <FlowInput field="english" label="Has your friend taken an English test?" initial="Yes" className="[word-break:break-word] flex-[1_0_0] font-medium leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)] text-left"/>
            <IconChevronDown className="relative shrink-0 size-[18px]"/>
          </div>
        </a>
        <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex gap-[10px] items-start overflow-clip px-[14px] py-[12px] relative rounded-[14px] shrink-0 w-full" data-node-id="227:1515" data-name="Frame">
          <div className="relative shrink-0 size-[16px]" data-node-id="227:1516" data-name="Icon/info">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconInfo}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[17px] min-w-px relative text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="227:1519" data-ui-type="caption"><FlowText text="&#xA;            No problem — that won’t stop Arif from being verified. His advisor can help him plan a test.&#xA;          "/></p>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-start overflow-clip pt-[22px] px-[20px] relative shrink-0 w-full" data-node-id="227:1520" data-name="Frame">
        <IconLock className="relative shrink-0 size-[14px]"/>
        <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[17px] min-w-px relative text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="227:1524" data-ui-type="caption"><FlowText text="&#xA;          Only Arif’s BHE Uni advisor can open these files.&#xA;        "/></p>
      </div>
      <div className="absolute bg-[var(--color-bg-page,#faf8f6)] border-[var(--color-border-default,#e5e2eb)] border-solid border-t bottom-0 content-stretch flex flex-col gap-[8px] items-center left-0 overflow-clip pb-[34px] pt-[14px] px-[20px] right-0" data-node-id="227:1525" data-name="Sticky CTA">
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex items-start justify-center overflow-clip py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="227:1526" data-name="Button · Submit referral" data-ui-button="primary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="227:1527" data-ui-type="body-strong"><FlowText text="&#xA;            Submit referral&#xA;          "/></p>
        </a>
        <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="227:1528" data-ui-type="caption"><FlowText text="&#xA;          Arif will get an SMS to confirm&#xA;        "/></p>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="227:1529" data-name="Home Indicator"/>
    </div>);
}
