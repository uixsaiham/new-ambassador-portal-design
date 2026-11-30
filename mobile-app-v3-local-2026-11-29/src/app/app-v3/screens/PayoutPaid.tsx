import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconEye = "/app/v3/assets/0de12e8b-a95e-4693-b5b8-b00c17216bd3.svg";
const imgWiFi = "/app/v3/assets/d442aefa-fa3e-4fd8-8bb5-319bdc286d60.svg";
const imgIconX = "/app/v3/assets/9569b594-c25b-4f75-99d9-60cc51c81a16.svg";
const imgIconCheck = "/app/v3/assets/030cd9af-3b1d-40ab-8f69-91ee62e9416c.svg";
const imgIconCheck1 = "/app/v3/assets/72c65c31-31d1-44f4-ab57-a35423d6af8a.svg";
const imgIconCopy = "/app/v3/assets/04e1f61c-272b-451a-8e98-867045c8fe4d.svg";
const imgIconFileAlert = "/app/v3/assets/611057e8-1415-4ab3-8c2e-3574e8455b75.svg";
const imgIconHelp = "/app/v3/assets/83217497-0d1e-4486-a369-de675a397721.svg";
function IconEye({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:127" data-name="Icon/eye">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconEye}/>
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
export default function RequestPaid() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="210:1346" data-name="Request · Paid">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="210:1365" data-name="Header">
        <a className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="210:1366" data-name="Close">
          <div className="relative shrink-0 size-[20px]" data-node-id="210:1367" data-name="Icon/x">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
          </div>
        </a>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="210:1369" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1370" data-ui-type="body-strong"><FlowText text="&#xA;            Payout request&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="210:1371" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip px-[20px] py-[22px] relative shrink-0 w-full" data-node-id="210:1372" data-name="Status">
        <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex items-center justify-center overflow-clip relative rounded-[34px] shrink-0 size-[68px]" data-node-id="210:1373" data-name="Frame">
          <div className="relative shrink-0 size-[30px]" data-node-id="210:1374" data-name="Icon/check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
          </div>
        </div>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="210:1376" data-name="Gap"/>
        <p className="[word-break:break-word] font-extrabold leading-[0] min-w-full relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] text-center tracking-[-0.6px] w-[min-content]" data-node-id="210:1377" data-ui-type="h1">
          <span className="font-bold leading-[29px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[29px]"><FlowText text="2,000 sent to your bKash" amount/></span>
        </p>
        <p className="[word-break:break-word] font-normal leading-[21px] min-w-full relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] text-center w-[min-content]" data-node-id="210:1378" data-ui-type="body"><FlowText text="&#xA;          Sent manually by BHE Uni Finance on 10 Dec at 4:05 PM&#xA;        "/></p>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="210:1379" data-name="Tracker">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1380" data-name="Hairline"/>
        <div className="h-[18px] relative shrink-0 w-[10px]" data-node-id="210:1381" data-name="Gap"/>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1382" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0" data-node-id="210:1383" data-name="Frame">
            <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[22px]" data-node-id="210:1384" data-name="Frame">
              <div className="relative shrink-0 size-[12px]" data-node-id="210:1385" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck1}/>
              </div>
            </div>
            <div className="bg-[var(--color-icon-success,#15803d)] flex-[1_0_0] min-h-px relative w-[2px]" data-node-id="210:1387" data-name="Rectangle"/>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-[20px] relative" data-node-id="210:1388" data-name="Frame">
            <div className="[word-break:break-word] content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1389" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="210:1390" data-ui-type="body-strong"><FlowText text="&#xA;                Requested&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="210:1391" data-ui-type="caption"><FlowText text="&#xA;                11:32 AM&#xA;              "/></p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1392" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0" data-node-id="210:1393" data-name="Frame">
            <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[22px]" data-node-id="210:1394" data-name="Frame">
              <div className="relative shrink-0 size-[12px]" data-node-id="210:1395" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck1}/>
              </div>
            </div>
            <div className="bg-[var(--color-icon-success,#15803d)] flex-[1_0_0] min-h-px relative w-[2px]" data-node-id="210:1397" data-name="Rectangle"/>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pb-[20px] relative" data-node-id="210:1398" data-name="Frame">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1399" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="210:1400" data-ui-type="body-strong"><FlowText text="&#xA;                Approved&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="210:1401" data-ui-type="caption"><FlowText text="&#xA;                2:10 PM&#xA;              "/></p>
            </div>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="210:1402" data-ui-type="caption"><FlowText text="&#xA;              by Farzana Akter, Finance&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1403" data-name="Frame">
          <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0" data-node-id="210:1404" data-name="Frame">
            <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[22px]" data-node-id="210:1405" data-name="Frame">
              <div className="relative shrink-0 size-[12px]" data-node-id="210:1406" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck1}/>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="210:1408" data-name="Frame">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="210:1409" data-name="Frame">
              <p className="flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="210:1410" data-ui-type="body-strong"><FlowText text="&#xA;                Sent to your bKash&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="210:1411" data-ui-type="caption"><FlowText text="&#xA;                4:05 PM&#xA;              "/></p>
            </div>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="210:1412" data-ui-type="caption"><FlowText text="&#xA;              TrxID 9KX4A2B7QH&#xA;            "/></p>
          </div>
        </div>
        <div className="h-[16px] relative shrink-0 w-[10px]" data-node-id="210:1413" data-name="Gap"/>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1414" data-name="Hairline"/>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="210:1415" data-name="Frame">
          <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="210:1416" data-ui-type="body"><FlowText text="&#xA;            TrxID&#xA;          "/></p>
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1417" data-ui-type="body-strong"><FlowText text="&#xA;            9KX4A2B7QH&#xA;          "/></p>
          <div className="relative shrink-0 size-[15px]" data-node-id="210:1418" data-name="Icon/copy">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCopy}/>
          </div>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="210:1421" data-name="Hairline"/>
        <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[10px] items-center overflow-clip pl-[10px] pr-[12px] py-[8px] relative rounded-[12px] shrink-0 w-full" data-node-id="210:1422" data-name="Receipt">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[30px]" data-node-id="210:1423" data-name="Frame">
            <div className="relative shrink-0 size-[14px]" data-node-id="210:1424" data-name="Icon/file-alert">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="210:1427" data-name="Frame">
            <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="210:1428" data-ui-type="label"><FlowText text="&#xA;              bKash receipt · REQ-10582&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="210:1429" data-ui-type="caption"><FlowText text="&#xA;              Uploaded by finance · PNG&#xA;            "/></p>
          </div>
          <IconEye className="relative shrink-0 size-[16px]"/>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="210:1433" data-name="Spacer"/>
      <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="210:1434" data-name="CTA">
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="210:1435" data-name="Button · Done" data-ui-button="secondary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="210:1436" data-ui-type="body-strong"><FlowText text="&#xA;            Done&#xA;          "/></p>
        </a>
        <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="210:1437" data-name="Button · Report a problem" data-ui-button="text">
          <div className="relative shrink-0 size-[18px]" data-node-id="210:1438" data-name="Icon/help">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconHelp}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-brand,#323d86)] whitespace-nowrap" data-node-id="210:1441" data-ui-type="body-strong"><FlowText text="&#xA;            Report a problem&#xA;          "/></p>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="210:1442" data-name="Home Indicator"/>
    </div>);
}
