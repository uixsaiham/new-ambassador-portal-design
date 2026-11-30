import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconChevronRight = "/app/v3/assets/b0278523-2df0-4c0d-b4b0-4cbc18657b5b.svg";
const imgWiFi = "/app/v3/assets/536b9f5b-3004-48d5-8d27-c6e3c6769923.svg";
const imgIconPhone = "/app/v3/assets/7fab9729-03e4-49d6-9a72-69fd5404e6d2.svg";
const imgIconDownload = "/app/v3/assets/104af8ca-c34e-4992-8002-0d2709ef6dd1.svg";
const imgIconFileAlert = "/app/v3/assets/04f4b762-10d3-4014-9219-ed0cb5663fe1.svg";
function IconChevronRight({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:65" data-name="Icon/chevron-right">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronRight}/>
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
export default function VerifyLeadUpload() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] relative size-full" data-node-id="207:1040" data-name="Verify lead · Upload">
      <StatusBar className="absolute content-stretch flex h-[54px] items-center left-0 pt-[2px] px-[16px] top-0 w-[390px]"/>
      <button className="absolute bg-[rgba(15,18,41,0.5)] block cursor-pointer h-[844px] left-0 top-0 w-[390px]" data-node-id="207:1059" data-name="Dim"/>
      <div className="absolute bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col gap-[18px] items-start left-0 overflow-clip pb-[44px] pt-[10px] px-[20px] rounded-tl-[28px] rounded-tr-[28px] top-[255px] w-[390px]" data-node-id="207:1060" data-name="Sheet">
        <div className="content-stretch flex items-start justify-center overflow-clip relative shrink-0 w-full" data-node-id="207:1061" data-name="Frame">
          <div className="bg-[var(--color-border-strong,#c9c6d4)] h-[5px] relative rounded-[3px] shrink-0 w-[36px]" data-node-id="207:1062" data-name="Rectangle"/>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="207:1063" data-name="Frame">
          <p className="font-extrabold leading-[26px] relative shrink-0 text-[20px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px] whitespace-nowrap" data-node-id="207:1064" data-ui-type="h2"><FlowText text="&#xA;            Add passport&#xA;          "/></p>
          <p className="font-normal leading-[21px] min-w-full relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="207:1065" data-ui-type="body"><FlowText text="&#xA;            Photo page or proof of application. JPG, PNG or PDF up to 10 MB.&#xA;          "/></p>
        </div>
        <div className="bg-[var(--color-bg-muted,#e8e5e2)] h-[170px] overflow-clip relative rounded-[18px] shrink-0 w-full" data-node-id="207:1066" data-name="Scan guide">
          <div className="absolute border-2 border-[var(--color-bg-brand,#283270)] border-dashed h-[130px] left-[56px] rounded-[10px] top-[20px] w-[230px]" data-node-id="207:1067" data-name="Rectangle"/>
          <p className="[word-break:break-word] absolute font-normal leading-[17px] left-[74.5px] text-[12px] text-[color:var(--color-text-secondary,#6b6882)] top-[76px] whitespace-nowrap" data-node-id="207:1068" data-ui-type="caption"><FlowText text="&#xA;            Fit all four corners inside the frame&#xA;          "/></p>
        </div>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="207:1069" data-name="Source · Take a photo">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[42px]" data-node-id="207:1070" data-name="Frame">
            <div className="relative shrink-0 size-[19px]" data-node-id="207:1071" data-name="Icon/phone">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative text-left whitespace-nowrap" data-node-id="207:1074" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="207:1075" data-ui-type="body-strong"><FlowText text="&#xA;              Take a photo&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="207:1076" data-ui-type="caption"><FlowText text="&#xA;              Best for passports and certificates&#xA;            "/></p>
          </div>
          <IconChevronRight className="relative shrink-0 size-[18px]"/>
        </a>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="207:1079" data-name="Source · Choose from gallery">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[42px]" data-node-id="207:1080" data-name="Frame">
            <div className="relative shrink-0 size-[19px]" data-node-id="207:1081" data-name="Icon/download">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconDownload}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative text-left whitespace-nowrap" data-node-id="207:1083" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="207:1084" data-ui-type="body-strong"><FlowText text="&#xA;              Choose from gallery&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="207:1085" data-ui-type="caption"><FlowText text="&#xA;              Photos already on your phone&#xA;            "/></p>
          </div>
          <IconChevronRight className="relative shrink-0 size-[18px]"/>
        </a>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-center overflow-clip py-[12px] relative shrink-0 w-full" data-node-id="207:1088" data-name="Source · Upload a PDF">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[42px]" data-node-id="207:1089" data-name="Frame">
            <div className="relative shrink-0 size-[19px]" data-node-id="207:1090" data-name="Icon/file-alert">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative text-left whitespace-nowrap" data-node-id="207:1093" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="207:1094" data-ui-type="body-strong"><FlowText text="&#xA;              Upload a PDF&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="207:1095" data-ui-type="caption"><FlowText text="&#xA;              From Files, Drive or email&#xA;            "/></p>
          </div>
          <IconChevronRight className="relative shrink-0 size-[18px]"/>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="207:1098" data-name="Home Indicator"/>
    </div>);
}
