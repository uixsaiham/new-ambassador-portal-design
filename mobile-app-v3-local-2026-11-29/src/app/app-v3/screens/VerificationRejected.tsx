import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconEye = "/app/v3/assets/0ca0bc35-9be1-4871-b39c-8849be645672.svg";
const imgWiFi = "/app/v3/assets/0674505a-c8cb-4d21-944a-f6cfa1e4f2bc.svg";
const imgIconX = "/app/v3/assets/97dcddf7-cb7a-47bb-80f6-fb0c145e0165.svg";
const imgIconAlert = "/app/v3/assets/18778e83-dd59-46de-9a9d-2e9d65fd4374.svg";
const imgIconX1 = "/app/v3/assets/84cc244e-5469-4e16-b1b7-b963dc78e39b.svg";
const imgIconFileAlert = "/app/v3/assets/77ac520a-0a47-410d-8e7d-48b760654f5f.svg";
const imgIconRefresh = "/app/v3/assets/432c9564-3505-4d24-8a5c-91dbb848cac6.svg";
const imgIconInfo = "/app/v3/assets/72c3849b-8c28-423f-9f1b-17fc40b1b040.svg";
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
export default function VerifyLeadNotVerified() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="207:1227" data-name="Verify lead · Not verified">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="207:1246" data-name="Header">
        <a className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="207:1247" data-name="Close">
          <div className="relative shrink-0 size-[20px]" data-node-id="207:1248" data-name="Icon/x">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
          </div>
        </a>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="207:1250" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:1251" data-ui-type="body-strong"><FlowText text="&#xA;            Lead verification&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="207:1252" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center overflow-clip pb-[26px] pt-[28px] px-[20px] relative shrink-0 w-full" data-node-id="207:1253" data-name="Status">
        <div className="bg-[var(--color-bg-danger,#fdecec)] content-stretch flex items-center justify-center overflow-clip relative rounded-[36px] shrink-0 size-[72px]" data-node-id="207:1254" data-name="Frame">
          <div className="relative shrink-0 size-[32px]" data-node-id="207:1255" data-name="Icon/alert">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconAlert}/>
          </div>
        </div>
        <div className="h-[6px] relative shrink-0 w-[10px]" data-node-id="207:1258" data-name="Gap"/>
        <p className="[word-break:break-word] font-extrabold leading-[29px] min-w-full relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] text-center tracking-[-0.6px] w-[min-content]" data-node-id="207:1259" data-ui-type="h1"><FlowText text="&#xA;          We couldn’t verify Arif yet&#xA;        "/></p>
        <p className="[word-break:break-word] font-normal leading-[21px] min-w-full relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] text-center w-[min-content]" data-node-id="207:1260" data-ui-type="body"><FlowText text="&#xA;          Fix these two things and resubmit — nothing else needs to change.&#xA;        "/></p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="207:1261" data-name="Issues">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="207:1262" data-name="Hairline"/>
        <div className="h-[6px] relative shrink-0 w-[10px]" data-node-id="207:1263" data-name="Gap"/>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="207:1264" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="207:1265" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#c4531a)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="207:1266" data-ui-type="overline"><FlowText text="&#xA;            NEEDS FIXING&#xA;          "/></p>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="207:1267" data-name="Frame">
          <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="207:1268" data-name="Frame">
            <div className="bg-[var(--color-icon-danger,#c62828)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[24px]" data-node-id="207:1269" data-name="Frame">
              <div className="relative shrink-0 size-[13px]" data-node-id="207:1270" data-name="Icon/x">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX1}/>
              </div>
            </div>
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:1272" data-ui-type="body-strong"><FlowText text="&#xA;              Passport photo is blurry&#xA;            "/></p>
          </div>
          <p className="[word-break:break-word] font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="207:1273" data-ui-type="caption"><FlowText text="&#xA;            The name and passport number can’t be read.&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-danger,#c62828)] border-solid content-stretch flex gap-[10px] items-center overflow-clip pl-[10px] pr-[12px] py-[8px] relative rounded-[12px] shrink-0 w-full" data-node-id="207:1274" data-name="File · Passport_Arif.jpg">
            <div className="bg-[var(--color-bg-danger,#fdecec)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[30px]" data-node-id="207:1275" data-name="Frame">
              <div className="relative shrink-0 size-[14px]" data-node-id="207:1276" data-name="Icon/file-alert">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="207:1279" data-name="Frame">
              <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="207:1280" data-ui-type="label"><FlowText text="&#xA;                Passport_Arif.jpg&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-danger,#c62828)]" data-node-id="207:1281" data-ui-type="caption"><FlowText text="&#xA;                Rejected by advisor · 11 Dec&#xA;              "/></p>
            </div>
            <IconEye className="relative shrink-0 size-[16px]"/>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip py-[8px] relative shrink-0 w-full" data-node-id="207:1285" data-name="Frame">
          <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="207:1286" data-name="Frame">
            <div className="bg-[var(--color-icon-danger,#c62828)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[24px]" data-node-id="207:1287" data-name="Frame">
              <div className="relative shrink-0 size-[13px]" data-node-id="207:1288" data-name="Icon/x">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX1}/>
              </div>
            </div>
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:1290" data-ui-type="body-strong"><FlowText text="&#xA;              Name doesn’t match&#xA;            "/></p>
          </div>
          <p className="[word-break:break-word] font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="207:1291" data-ui-type="caption"><FlowText text="&#xA;            Transcript says “Md. Arif Hossen”. Add a note or a matching document.&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-danger,#c62828)] border-solid content-stretch flex gap-[10px] items-center overflow-clip pl-[10px] pr-[12px] py-[8px] relative rounded-[12px] shrink-0 w-full" data-node-id="207:1292" data-name="File · HSC_Transcript_Arif.pdf">
            <div className="bg-[var(--color-bg-danger,#fdecec)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[30px]" data-node-id="207:1293" data-name="Frame">
              <div className="relative shrink-0 size-[14px]" data-node-id="207:1294" data-name="Icon/file-alert">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="207:1297" data-name="Frame">
              <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="207:1298" data-ui-type="label"><FlowText text="&#xA;                HSC_Transcript_Arif.pdf&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-danger,#c62828)]" data-node-id="207:1299" data-ui-type="caption"><FlowText text="&#xA;                Rejected by advisor · 11 Dec&#xA;              "/></p>
            </div>
            <IconEye className="relative shrink-0 size-[16px]"/>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="207:1303" data-name="Spacer"/>
      <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="207:1304" data-name="CTA">
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex gap-[8px] items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="207:1305" data-name="Button · Fix and resubmit" data-ui-button="primary">
          <div className="relative shrink-0 size-[18px]" data-node-id="207:1306" data-name="Icon/refresh">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconRefresh}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="207:1309" data-ui-type="body-strong"><FlowText text="&#xA;            Fix and resubmit&#xA;          "/></p>
        </a>
        <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="207:1310" data-name="Button · Ask the advisor" data-ui-button="text">
          <div className="relative shrink-0 size-[18px]" data-node-id="207:1311" data-name="Icon/info">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconInfo}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-brand,#323d86)] whitespace-nowrap" data-node-id="207:1314" data-ui-type="body-strong"><FlowText text="&#xA;            Ask the advisor&#xA;          "/></p>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="207:1315" data-name="Home Indicator"/>
    </div>);
}
