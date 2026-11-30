import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgWiFi = "/app/v3/assets/7195b726-8271-4e84-9fb1-c16053c31645.svg";
const imgIconX = "/app/v3/assets/7d136515-0b5b-4c2c-aa05-394e04c65cb6.svg";
const imgIconClock = "/app/v3/assets/ff069d57-67d1-4757-992c-fad634b9e275.svg";
const imgIconCheck = "/app/v3/assets/362a4aaf-20fb-46d4-8dda-46cdc404959f.svg";
const imgFrame1 = "/app/v3/assets/64b73a63-6b32-4a20-881f-1b956084b0d5.svg";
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
export default function RequestUnderReview() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="210:1266" data-name="Request · Under review">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="210:1285" data-name="Header">
        <a className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="210:1286" data-name="Close">
          <div className="relative shrink-0 size-[20px]" data-node-id="210:1287" data-name="Icon/x">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
          </div>
        </a>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="210:1289" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1290" data-ui-type="body-strong"><FlowText text="&#xA;            Payout request&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="210:1291" data-name="Frame"/>
      </div>
      <a className="content-stretch cursor-pointer flex flex-col gap-[8px] items-center overflow-clip px-[20px] py-[22px] relative shrink-0 w-full" data-node-id="210:1292" data-name="Status">
        <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex items-center justify-center overflow-clip relative rounded-[34px] shadow-[0px_0px_0px_12px_rgba(234,109,40,0.14)] shrink-0 size-[68px]" data-node-id="210:1293" data-name="Frame">
          <div className="relative shrink-0 size-[30px]" data-node-id="210:1294" data-name="Icon/clock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock}/>
          </div>
        </div>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="210:1297" data-name="Gap"/>
        <p className="[word-break:break-word] font-extrabold leading-[29px] min-w-full relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] text-center tracking-[-0.6px] w-[min-content]" data-node-id="210:1298" data-ui-type="h1"><FlowText text="&#xA;          Request sent to finance&#xA;        "/></p>
        <p className="[word-break:break-word] font-normal leading-[0] min-w-full relative shrink-0 text-[0px] text-[color:var(--color-text-secondary,#6b6882)] text-center w-[min-content]" data-node-id="210:1299" data-ui-type="amount">
          <span className="leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[21px] text-[14px]"><FlowText text="2,000 to bKash · REQ-10582" amount/></span>
        </p>
      </a>
      <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="210:1300" data-name="Tracker">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1301" data-name="Hairline"/>
        <div className="h-[18px] relative shrink-0 w-[10px]" data-node-id="210:1302" data-name="Gap"/>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1303" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0" data-node-id="210:1304" data-name="Frame">
            <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[22px]" data-node-id="210:1305" data-name="Frame">
              <div className="relative shrink-0 size-[12px]" data-node-id="210:1306" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] min-h-px relative w-[2px]" data-node-id="210:1308" data-name="Rectangle"/>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-[20px] relative" data-node-id="210:1309" data-name="Frame">
            <div className="[word-break:break-word] content-stretch flex items-start overflow-clip relative shrink-0 text-left w-full" data-node-id="210:1310" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="210:1311" data-ui-type="body-strong"><FlowText text="&#xA;                Requested&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="210:1312" data-ui-type="caption"><FlowText text="&#xA;                10 Dec, 11:32 AM&#xA;              "/></p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1313" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0 w-[22px]" data-node-id="210:1314" data-name="Frame">
            <div className="relative shrink-0 size-[22px]" data-node-id="215:8941">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1}/>
            </div>
            <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] min-h-px relative w-[2px]" data-node-id="210:1316" data-name="Rectangle"/>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pb-[20px] relative text-left" data-node-id="210:1317" data-name="Frame">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1318" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="210:1319" data-ui-type="body-strong"><FlowText text="&#xA;                Under review&#xA;              "/></p>
              <p className="font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#c4531a)] whitespace-nowrap" data-node-id="210:1320" data-ui-type="caption"><FlowText text="&#xA;                In progress&#xA;              "/></p>
            </div>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="210:1321" data-ui-type="caption"><FlowText text="&#xA;              Finance is checking your balance and account&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1322" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0" data-node-id="210:1323" data-name="Frame">
            <div className="bg-[var(--color-bg-page,#faf8f6)] border-[1.5px] border-[var(--color-border-strong,#c9c6d4)] border-solid relative rounded-[11px] shrink-0 size-[22px]" data-node-id="210:1324" data-name="Frame"/>
            <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] min-h-px relative w-[2px]" data-node-id="210:1325" data-name="Rectangle"/>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-[20px] relative" data-node-id="210:1326" data-name="Frame">
            <div className="[word-break:break-word] content-stretch flex items-start overflow-clip relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)] text-left w-full" data-node-id="210:1327" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px]" data-node-id="210:1328" data-ui-type="body-strong"><FlowText text="&#xA;                Approved&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] whitespace-nowrap" data-node-id="210:1329" data-ui-type="caption">
                ​
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1330" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0" data-node-id="210:1331" data-name="Frame">
            <div className="bg-[var(--color-bg-page,#faf8f6)] border-[1.5px] border-[var(--color-border-strong,#c9c6d4)] border-solid relative rounded-[11px] shrink-0 size-[22px]" data-node-id="210:1332" data-name="Frame"/>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative text-left" data-node-id="210:1333" data-name="Frame">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)] w-full" data-node-id="210:1334" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px]" data-node-id="210:1335" data-ui-type="body-strong"><FlowText text="&#xA;                Sent to your bKash&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] whitespace-nowrap" data-node-id="210:1336" data-ui-type="caption"><FlowText text="&#xA;                Within 2 working days&#xA;              "/></p>
            </div>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="210:1337" data-ui-type="caption"><FlowText text="&#xA;              You’ll get the TrxID and receipt&#xA;            "/></p>
          </div>
        </div>
        <div className="h-[16px] relative shrink-0 w-[10px]" data-node-id="210:1338" data-name="Gap"/>
      </a>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="210:1339" data-name="Spacer"/>
      <div className="content-stretch cursor-pointer flex flex-col gap-[8px] items-start overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="210:1340" data-name="CTA">
        <a className="border border-[var(--color-border-strong,#c9c6d4)] border-solid content-stretch flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="210:1341" data-name="Button · Back to wallet" data-ui-button="secondary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left whitespace-nowrap" data-node-id="210:1342" data-ui-type="body-strong"><FlowText text="&#xA;            Back to wallet&#xA;          "/></p>
        </a>
        <a className="content-stretch flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="210:1343" data-name="Button · Cancel request" data-ui-button="text">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-danger,#c62828)] text-left whitespace-nowrap" data-node-id="210:1344" data-ui-type="body-strong"><FlowText text="&#xA;            Cancel request&#xA;          "/></p>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="210:1345" data-name="Home Indicator"/>
    </div>);
}
