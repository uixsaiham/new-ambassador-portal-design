import { FlowText, FlowInput } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconLock = "/app/v3/assets/cf03c7d5-5e21-4296-833e-c4235fea301c.svg";
const imgIconChevronDown = "/app/v3/assets/5c9bee7e-3b63-42a0-863b-eb56cd1a5973.svg";
const imgIconX = "/app/v3/assets/78d66cd2-7f22-4f3a-a1e3-37a26851b370.svg";
const imgWiFi = "/app/v3/assets/9f0e9284-1be4-4f2a-a96a-c218ca616559.svg";
const imgIconChevronLeft = "/app/v3/assets/53cc418f-d7a9-4650-a0cb-9ca17ac090a7.svg";
const imgIconFileAlert = "/app/v3/assets/dc0b8a79-9b31-4e0d-93e2-417437a9a420.svg";
const imgIconCheck = "/app/v3/assets/608fb552-ea09-48be-b292-916cb86e33e5.svg";
const imgIconChevronDown1 = "/app/v3/assets/6a7cf4f4-f5ff-4787-a842-cc64d8f84117.svg";
const imgIconCheck1 = "/app/v3/assets/b3c32d9b-afa2-4781-8512-fd7a7c1af631.svg";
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
export default function AddReferralDocumentsTestType() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start pb-[140px] relative size-full" data-node-id="227:1308" data-name="Add referral · Documents (test type)">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="227:1327" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="227:1328" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="227:1329" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="227:1331" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1332" data-ui-type="body-strong"><FlowText text="&#xA;            New referral&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="227:1333" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="227:1334" data-name="Title">
        <div className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="227:1335" data-name="Steps">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="227:1336" data-name="Rectangle"/>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[2px]" data-node-id="227:1337" data-name="Rectangle"/>
        </div>
        <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="227:1338" data-ui-type="overline"><FlowText text="&#xA;          STEP 2 OF 2 · DOCUMENTS&#xA;        "/></p>
        <p className="[word-break:break-word] font-extrabold leading-[34px] min-w-full relative shrink-0 text-[28px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.7px] w-[min-content]" data-node-id="227:1339" data-ui-type="h1"><FlowText text="&#xA;          Add Arif’s certificates&#xA;        "/></p>
        <p className="[word-break:break-word] font-normal leading-[0] min-w-full relative shrink-0 text-[0px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="227:1340" data-ui-type="amount">
          <span className="leading-[21px] text-[14px]"><FlowText text="These help an advisor verify Arif as a potential student — that’s when you earn "/></span>
          <span className="leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[21px] text-[14px]">300.</span>
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pt-[24px] px-[20px] relative shrink-0 w-full" data-node-id="227:1341" data-name="Form">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="227:1342" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1343" data-ui-type="body-strong"><FlowText text="&#xA;            SSC certificate&#xA;          "/></p>
          <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="227:1344" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#ea6d28)] whitespace-nowrap" data-node-id="227:1345" data-ui-type="caption"><FlowText text="&#xA;              Required&#xA;            "/></p>
          </div>
        </div>
        <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[10px] pr-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="227:1346" data-name="File · SSC_Certificate_Arif.pdf" data-ui-surface="card">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[36px]" data-node-id="227:1347" data-name="Frame">
            <div className="relative shrink-0 size-[16px]" data-node-id="227:1348" data-name="Icon/file-alert">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative" data-node-id="227:1351" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1352" data-ui-type="label"><FlowText text="&#xA;              SSC_Certificate_Arif.pdf&#xA;            "/></p>
            <div className="content-stretch flex gap-[5px] items-center overflow-clip relative shrink-0" data-node-id="227:1353" data-name="Frame">
              <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[14px]" data-node-id="227:1354" data-name="Frame">
                <div className="relative shrink-0 size-[9px]" data-node-id="227:1355" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
                </div>
              </div>
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="227:1357" data-ui-type="caption"><FlowText text="&#xA;                980 KB · uploaded&#xA;              "/></p>
            </div>
          </div>
          <IconX className="relative shrink-0 size-[18px]"/>
        </div>
        <div className="h-[6px] relative shrink-0 w-[10px]" data-node-id="227:1360" data-name="Frame"/>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="227:1361" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1362" data-ui-type="body-strong"><FlowText text="&#xA;            HSC certificate&#xA;          "/></p>
          <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="227:1363" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#ea6d28)] whitespace-nowrap" data-node-id="227:1364" data-ui-type="caption"><FlowText text="&#xA;              Required&#xA;            "/></p>
          </div>
        </div>
        <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[10px] pr-[12px] py-[10px] relative rounded-[14px] shrink-0 w-full" data-node-id="227:1365" data-name="File · HSC_Certificate_Arif.pdf" data-ui-surface="card">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[36px]" data-node-id="227:1366" data-name="Frame">
            <div className="relative shrink-0 size-[16px]" data-node-id="227:1367" data-name="Icon/file-alert">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative" data-node-id="227:1370" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1371" data-ui-type="label"><FlowText text="&#xA;              HSC_Certificate_Arif.pdf&#xA;            "/></p>
            <div className="content-stretch flex gap-[5px] items-center overflow-clip relative shrink-0" data-node-id="227:1372" data-name="Frame">
              <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[14px]" data-node-id="227:1373" data-name="Frame">
                <div className="relative shrink-0 size-[9px]" data-node-id="227:1374" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
                </div>
              </div>
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="227:1376" data-ui-type="caption"><FlowText text="&#xA;                1.2 MB · uploaded&#xA;              "/></p>
            </div>
          </div>
          <IconX className="relative shrink-0 size-[18px]"/>
        </div>
        <div className="relative shrink-0 size-[10px]" data-node-id="227:1379" data-name="Frame"/>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="227:1380" data-name="Rectangle"/>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="227:1381" data-name="Frame"/>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="227:1382" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1383" data-ui-type="body-strong"><FlowText text="&#xA;            English test&#xA;          "/></p>
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="227:1384" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="227:1385" data-ui-type="caption"><FlowText text="&#xA;              Optional&#xA;            "/></p>
          </div>
        </div>
        <a className="content-stretch cursor-pointer flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="227:1386" data-name="Select · Has Arif taken an English test?">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] text-left whitespace-nowrap" data-node-id="227:1387" data-ui-type="label"><FlowText text="&#xA;            Has Arif taken an English test?&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[10px] h-[52px] items-center overflow-clip pl-[16px] pr-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="227:1388" data-name="Field">
            <FlowInput field="english" label="Has your friend taken an English test?" initial="Yes" className="[word-break:break-word] flex-[1_0_0] font-medium leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)] text-left"/>
            <IconChevronDown className="relative shrink-0 size-[18px]"/>
          </div>
        </a>
        <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="227:1392" data-name="Select · Which test?">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="227:1393" data-ui-type="label"><FlowText text="&#xA;            Which test?&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border-[1.5px] border-[var(--color-border-brand,#3e4a9c)] border-solid content-stretch flex gap-[10px] h-[52px] items-center overflow-clip pl-[16px] pr-[14px] relative rounded-[14px] shrink-0 w-full" data-node-id="227:1394" data-name="Field">
            <FlowInput field="test" label="Which test?" initial="IELTS" className="[word-break:break-word] flex-[1_0_0] font-medium leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-tertiary,#9895aa)]"/>
            <div className="flex items-center justify-center relative shrink-0" data-node-id="227:1396">
              <div className="flex-none rotate-180">
                <div className="relative size-[18px]" data-name="Icon/chevron-down">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronDown1}/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex flex-col items-start overflow-clip py-[6px] relative rounded-[16px] shadow-[0px_14px_32px_0px_rgba(13,15,51,0.16)] shrink-0 w-full" data-node-id="227:1398" data-name="Dropdown menu">
          <a className="bg-[var(--color-bg-brand-tint,rgba(230,232,244,0.6))] content-stretch cursor-pointer flex gap-[10px] items-center overflow-clip px-[16px] py-[11px] relative shrink-0 w-full" data-node-id="227:1399" data-name="Option · IELTS">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative text-left whitespace-nowrap" data-node-id="227:1400" data-name="Frame">
              <p className="font-bold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="227:1401" data-ui-type="body-strong"><FlowText text="&#xA;                IELTS&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="227:1402" data-ui-type="caption"><FlowText text="&#xA;                Academic or General&#xA;              "/></p>
            </div>
            <div className="relative shrink-0 size-[18px]" data-node-id="227:1403" data-name="Icon/check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck1}/>
            </div>
          </a>
          <div className="content-stretch flex items-center overflow-clip px-[16px] py-[11px] relative shrink-0 w-full" data-node-id="227:1405" data-name="Option · PTE Academic">
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="227:1406" data-name="Frame">
              <p className="[word-break:break-word] font-medium leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1407" data-ui-type="body"><FlowText text="&#xA;                PTE Academic&#xA;              "/></p>
            </div>
          </div>
          <div className="content-stretch flex items-center overflow-clip px-[16px] py-[11px] relative shrink-0 w-full" data-node-id="227:1408" data-name="Option · Duolingo English Test">
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="227:1409" data-name="Frame">
              <p className="[word-break:break-word] font-medium leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1410" data-ui-type="body"><FlowText text="&#xA;                Duolingo English Test&#xA;              "/></p>
            </div>
          </div>
          <div className="content-stretch flex items-center overflow-clip px-[16px] py-[11px] relative shrink-0 w-full" data-node-id="227:1411" data-name="Option · TOEFL iBT">
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="227:1412" data-name="Frame">
              <p className="[word-break:break-word] font-medium leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1413" data-ui-type="body"><FlowText text="&#xA;                TOEFL iBT&#xA;              "/></p>
            </div>
          </div>
          <div className="content-stretch flex items-center overflow-clip px-[16px] py-[11px] relative shrink-0 w-full" data-node-id="227:1414" data-name="Option · MOI letter">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="227:1415" data-name="Frame">
              <p className="font-medium leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="227:1416" data-ui-type="body"><FlowText text="&#xA;                MOI letter&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="227:1417" data-ui-type="caption"><FlowText text="&#xA;                Medium of Instruction — English&#xA;              "/></p>
            </div>
          </div>
          <div className="content-stretch flex items-center overflow-clip px-[16px] py-[11px] relative shrink-0 w-full" data-node-id="227:1418" data-name="Option · Other">
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="227:1419" data-name="Frame">
              <p className="[word-break:break-word] font-medium leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="227:1420" data-ui-type="body"><FlowText text="&#xA;                Other&#xA;              "/></p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-start overflow-clip pt-[22px] px-[20px] relative shrink-0 w-full" data-node-id="227:1421" data-name="Frame">
        <IconLock className="relative shrink-0 size-[14px]"/>
        <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[17px] min-w-px relative text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="227:1425" data-ui-type="caption"><FlowText text="&#xA;          Only Arif’s BHE Uni advisor can open these files.&#xA;        "/></p>
      </div>
      <div className="absolute bg-[var(--color-bg-page,#faf8f6)] border-[var(--color-border-default,#e5e2eb)] border-solid border-t bottom-0 content-stretch flex flex-col gap-[8px] items-center left-0 overflow-clip pb-[34px] pt-[14px] px-[20px] right-0" data-node-id="227:1426" data-name="Sticky CTA">
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex items-start justify-center overflow-clip py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="227:1427" data-name="Button · Submit referral" data-ui-button="primary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="227:1428" data-ui-type="body-strong"><FlowText text="&#xA;            Submit referral&#xA;          "/></p>
        </a>
        <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="227:1429" data-ui-type="caption"><FlowText text="&#xA;          Arif will get an SMS to confirm&#xA;        "/></p>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="227:1430" data-name="Home Indicator"/>
    </div>);
}
