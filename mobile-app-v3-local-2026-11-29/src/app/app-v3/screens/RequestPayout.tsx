import { FlowAmount, FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgWiFi = "/app/v3/assets/f391ffb5-e3b1-4331-a7ce-5ac5d1fa9b9a.svg";
const imgIconChevronLeft = "/app/v3/assets/9164baec-d780-487d-89ee-d937f0f1a8e1.svg";
const imgIconPhone = "/app/v3/assets/f4264d26-e9be-400b-95a6-f53f902f74e2.svg";
const imgEllipse = "/app/v3/assets/32a60470-083b-4acd-9220-0221f0af0cb3.svg";
const imgIconBank = "/app/v3/assets/ed6eca11-1e8f-4cff-9d75-af9be882680c.svg";
const imgEllipse1 = "/app/v3/assets/f651eebc-78c7-4f9f-9b16-fde19fc2b3a3.svg";
const imgIconPlus = "/app/v3/assets/f164f015-8893-48aa-88ff-6150f3b72675.svg";
const imgIconInfo = "/app/v3/assets/75d68109-4479-4c53-80a5-f62eca592d33.svg";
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
export default function RequestPayout() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="210:1034" data-name="Request payout">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="210:1053" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="210:1054" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="210:1055" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="210:1057" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1058" data-ui-type="body-strong"><FlowText text="&#xA;            Request payout&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="210:1059" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-center overflow-clip pt-[16px] px-[20px] relative shrink-0 w-full" data-node-id="210:1060" data-name="Amount">
        <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="210:1061" data-ui-type="label"><FlowText text="&#xA;          Amount&#xA;        "/></p>
        <div className="content-stretch flex gap-[2px] items-center overflow-clip relative shrink-0" data-node-id="210:1062" data-name="Frame">
          <FlowAmount className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[56px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-2.24px] whitespace-nowrap"/>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[46px] relative shrink-0 w-[3px]" data-node-id="210:1064" data-name="Rectangle"/>
        </div>
        <p className="[word-break:break-word] font-normal leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="210:1065" data-ui-type="amount">
          <span className="leading-[21px] text-[14px]"><FlowText text="of "/></span>
          <span className="leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[21px] text-[14px]"><FlowText text="2,100 available · minimum "/></span>
          <span className="leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[21px] text-[14px]">1,000</span>
        </p>
        <div className="relative shrink-0 size-[10px]" data-node-id="210:1066" data-name="Gap"/>
        <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="210:1067" data-name="Frame">
          <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-start overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="210:1068" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[0] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1069" data-ui-type="label">
              <span className="font-bold leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="leading-[18px]">1,000</span>
            </p>
          </div>
          <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-start overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="210:1070" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[0] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1071" data-ui-type="label">
              <span className="font-bold leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="leading-[18px]">1,500</span>
            </p>
          </div>
          <div className="bg-[var(--color-text-primary,#1a1832)] content-stretch flex items-start overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="210:1072" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[0] relative shrink-0 text-[13px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap" data-node-id="210:1073" data-ui-type="label">
              <span className="font-bold leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="leading-[18px]"><FlowText text="2,000"/></span>
            </p>
          </div>
          <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-start overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="210:1074" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="210:1075" data-ui-type="label"><FlowText text="&#xA;              All&#xA;            "/></p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[28px] px-[20px] relative shrink-0 w-full" data-node-id="210:1076" data-name="Send to">
        <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="210:1077" data-ui-type="label"><FlowText text="&#xA;          Send to&#xA;        "/></p>
        <div className="bg-[var(--color-bg-surface,white)] border-[1.5px] border-[var(--color-border-brand,#3e4a9c)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[14px] pr-[16px] py-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="210:1078" data-name="Method · bKash · 01712-•••678" data-ui-surface="card">
          <div className="bg-[var(--color-bg-bkash,#e2136e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[36px]" data-node-id="210:1079" data-name="Frame">
            <div className="relative shrink-0 size-[16px]" data-node-id="210:1080" data-name="Icon/phone">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="210:1083" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="210:1084" data-ui-type="body-strong"><FlowText text="&#xA;              bKash · 01712-•••678&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="210:1085" data-ui-type="caption"><FlowText text="&#xA;              Personal · Nusrat Jahan&#xA;            " amount/></p>
          </div>
          <div className="relative shrink-0 size-[20px]" data-node-id="210:1086" data-name="Ellipse">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
          </div>
        </div>
        <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[14px] pr-[16px] py-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id="210:1087" data-name="Method · Dutch-Bangla Bank ••••4821" data-ui-surface="card">
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[36px]" data-node-id="210:1088" data-name="Frame">
            <div className="relative shrink-0 size-[16px]" data-node-id="210:1089" data-name="Icon/bank">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBank}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="210:1092" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="210:1093" data-ui-type="body-strong"><FlowText text="&#xA;              Dutch-Bangla Bank ••••4821&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="210:1094" data-ui-type="caption"><FlowText text="&#xA;              Dhanmondi branch · Nusrat Jahan&#xA;            " amount/></p>
          </div>
          <div className="relative shrink-0 size-[20px]" data-node-id="210:1095" data-name="Ellipse">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1}/>
          </div>
        </div>
        <a className="content-stretch cursor-pointer flex gap-[8px] items-center overflow-clip pt-[6px] relative shrink-0" data-node-id="210:1096" data-name="Add payout account">
          <div className="relative shrink-0 size-[16px]" data-node-id="210:1097" data-name="Icon/plus">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPlus}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-brand,#323d86)] text-left whitespace-nowrap" data-node-id="210:1099" data-ui-type="label"><FlowText text="&#xA;            Add bKash or bank account&#xA;          "/></p>
        </a>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="210:1100" data-name="Spacer"/>
      <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="210:1101" data-name="CTA">
        <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex gap-[10px] items-start overflow-clip px-[14px] py-[12px] relative rounded-[14px] shrink-0 w-full" data-node-id="210:1102" data-name="Frame">
          <div className="relative shrink-0 size-[16px]" data-node-id="210:1103" data-name="Icon/info">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconInfo}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[17px] min-w-px relative text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="210:1106" data-ui-type="caption"><FlowText text="&#xA;            Our finance team reviews each request and sends the money manually, usually within 2 working days.&#xA;          "/></p>
        </div>
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="210:1107" data-name="Button · Continue" data-ui-button="primary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="210:1108" data-ui-type="body-strong"><FlowText text="&#xA;            Continue&#xA;          "/></p>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="210:1109" data-name="Home Indicator"/>
    </div>);
}
