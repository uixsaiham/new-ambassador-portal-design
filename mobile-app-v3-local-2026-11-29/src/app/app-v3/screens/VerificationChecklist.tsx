import { FlowText } from "../flow-runtime";
import { verificationChecks } from "../verification-model";
import { useFlowData, FlowInput } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconLock = "/app/v3/assets/f1dc4945-b264-4a43-a82a-cb3e8baaa0d1.svg";
const imgIconChevronDown = "/app/v3/assets/dd130e55-ed55-4645-bbaa-cb4a11ec825a.svg";
const imgIconEye = "/app/v3/assets/d0fa7090-d3f1-450e-9908-515ca5ce99c3.svg";
const imgWiFi = "/app/v3/assets/78430e16-22de-4bee-9e3c-89763eeb754f.svg";
const imgIconChevronLeft = "/app/v3/assets/7b5210e8-2c41-4c1f-b495-8d45a1d21f7e.svg";
const imgIconCheck = "/app/v3/assets/16f8e30c-74fc-459a-b3b6-22257e151c42.svg";
const imgIconFileAlert = "/app/v3/assets/183f6dfa-7e82-4d76-8572-e91b80ff3972.svg";
const imgIconPhone = "/app/v3/assets/36fefeaf-f463-4386-baf7-0edfae9ba540.svg";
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
export default function VerifyLeadChecklist() {
    const {data}=useFlowData();
    const checks=verificationChecks(data);
    const completed=checks.filter(Boolean).length;
    const ready=completed===5;
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start pb-[150px] relative size-full" data-node-id="207:890" data-name="Verify lead · Checklist">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="207:909" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="207:910" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="207:911" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="207:913" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:914" data-ui-type="body-strong"><FlowText text="&#xA;            Verify lead&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="207:915" data-name="Frame"/>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[8px] px-[20px] relative shrink-0 w-full" data-node-id="207:916" data-name="Title">
        <p className="font-extrabold leading-[34px] relative shrink-0 text-[28px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.7px] w-full" data-node-id="207:917" data-ui-type="h1"><FlowText text="&#xA;          Show us Arif is ready to apply&#xA;        "/></p>
        <p className="font-normal leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="207:918" data-ui-type="body">
          <span className="leading-[21px] text-[14px]"><FlowText text="Once an advisor verifies these, Arif counts as a potential student and you earn "/></span>
          <span className="leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[21px] text-[14px]">300.</span>
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip pb-[8px] pt-[20px] px-[20px] relative shrink-0 w-full" data-node-id="207:919" data-name="Progress">
        <div className="[word-break:break-word] content-stretch flex font-bold items-start overflow-clip relative shrink-0 text-[13px] w-full" data-node-id="207:920" data-name="Frame">
          <p className="flex-[1_0_0] leading-[18px] min-w-px relative text-[color:var(--color-text-primary,#1a1832)]" data-node-id="207:921">{completed} of 5 done</p>
          <p className="leading-[0] relative shrink-0 text-[color:var(--color-text-accent,#ea6d28)] whitespace-nowrap" data-node-id="207:922">
            <span className="leading-[18px]">+</span>
            <span className="leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
              ৳
            </span>
            <span className="leading-[18px]"><FlowText text="300 on approval"/></span>
          </p>
        </div>
        <div className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="207:923" data-name="Frame">
          <div className="bg-[var(--color-icon-success,#15803d)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="207:924" style={{background:checks[0]?"#15803d":"#e8e5e2"}} data-name="Rectangle"/>
          <div className="bg-[var(--color-icon-success,#15803d)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="207:925" style={{background:checks[1]?"#15803d":"#e8e5e2"}} data-name="Rectangle"/>
          <div className="bg-[var(--color-icon-success,#15803d)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="207:926" style={{background:checks[2]?"#15803d":"#e8e5e2"}} data-name="Rectangle"/>
          <div className="bg-[var(--color-icon-success,#15803d)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="207:927" style={{background:checks[3]?"#15803d":"#e8e5e2"}} data-name="Rectangle"/>
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="207:928" style={{background:checks[4]?"#15803d":"#e8e5e2"}} data-name="Rectangle"/>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="207:929" data-name="Checklist">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="207:930" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex flex-col gap-[12px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="207:931" data-name="Item · Academic certificate">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="207:932" data-name="Frame">
            <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[24px]" data-node-id="207:933" data-verification-done={checks[0]} data-name="Frame">
              <div className="relative shrink-0 size-[13px]" data-node-id="207:934" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative text-left" data-node-id="207:936" data-name="Frame">
              <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:937" data-ui-type="body-strong"><FlowText text="&#xA;                Academic certificate&#xA;              "/></p>
              <p className="font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] w-[min-content]" data-node-id="207:938" data-ui-type="caption"><FlowText text="&#xA;                HSC or Bachelor’s transcript&#xA;              "/></p>
            </div>
            <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-brand,#323d86)] text-left whitespace-nowrap" data-node-id="207:939" data-ui-type="label"><FlowText text="&#xA;              Replace&#xA;            "/></p>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[10px] items-center overflow-clip pl-[10px] pr-[12px] py-[8px] relative rounded-[12px] shrink-0 w-full" data-node-id="207:940" data-name="File · HSC_Transcript_Arif.pdf">
            <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[30px]" data-node-id="207:941" data-name="Frame">
              <div className="relative shrink-0 size-[14px]" data-node-id="207:942" data-name="Icon/file-alert">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative text-left whitespace-nowrap" data-node-id="207:945" data-name="Frame">
              <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="207:946" data-ui-type="label">{data.academic || "No document added"}</p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="207:947" data-ui-type="caption"><FlowText text="&#xA;                1.2 MB · uploaded 9 Dec&#xA;              "/></p>
            </div>
            <IconEye className="relative shrink-0 size-[16px]"/>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="207:951" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex flex-col gap-[12px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="207:952" data-name="Item · Passport">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="207:953" data-name="Frame">
            <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[24px]" data-node-id="207:954" data-verification-done={checks[1]} data-name="Frame">
              <div className="relative shrink-0 size-[13px]" data-node-id="207:955" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative text-left" data-node-id="207:957" data-name="Frame">
              <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:958" data-ui-type="body-strong"><FlowText text="&#xA;                Passport&#xA;              "/></p>
              <p className="font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] w-[min-content]" data-node-id="207:959" data-ui-type="caption"><FlowText text="&#xA;                Copy of photo page, or proof of application&#xA;              "/></p>
            </div>
            <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-brand,#323d86)] text-left whitespace-nowrap" data-node-id="207:960" data-ui-type="label"><FlowText text="&#xA;              Replace&#xA;            "/></p>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[10px] items-center overflow-clip pl-[10px] pr-[12px] py-[8px] relative rounded-[12px] shrink-0 w-full" data-node-id="207:961" data-name="File · Passport_Arif.jpg">
            <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[30px]" data-node-id="207:962" data-name="Frame">
              <div className="relative shrink-0 size-[14px]" data-node-id="207:963" data-name="Icon/file-alert">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative text-left whitespace-nowrap" data-node-id="207:966" data-name="Frame">
              <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="207:967" data-ui-type="label">{data.passport || "No document added"}</p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="207:968" data-ui-type="caption"><FlowText text="&#xA;                840 KB · uploaded 9 Dec&#xA;              "/></p>
            </div>
            <IconEye className="relative shrink-0 size-[16px]"/>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="207:972" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex flex-col gap-[12px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="207:973" data-name="Item · English test">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="207:974" data-name="Frame">
            <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[24px]" data-node-id="207:975" data-verification-done={checks[2]} data-name="Frame">
              <div className="relative shrink-0 size-[13px]" data-node-id="207:976" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative text-left" data-node-id="207:978" data-name="Frame">
              <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:979" data-ui-type="body-strong"><FlowText text="&#xA;                English test&#xA;              "/></p>
              <p className="font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] w-[min-content]" data-node-id="207:980" data-ui-type="caption"><FlowText text="&#xA;                IELTS, PTE or Duolingo — score or booked date&#xA;              "/></p>
            </div>
            <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-brand,#323d86)] text-left whitespace-nowrap" data-node-id="207:981" data-ui-type="label"><FlowText text="&#xA;              Replace&#xA;            "/></p>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[10px] items-center overflow-clip pl-[10px] pr-[12px] py-[8px] relative rounded-[12px] shrink-0 w-full" data-node-id="207:982" data-name="File · IELTS_TRF_6.5.pdf">
            <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[30px]" data-node-id="207:983" data-name="Frame">
              <div className="relative shrink-0 size-[14px]" data-node-id="207:984" data-name="Icon/file-alert">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative text-left whitespace-nowrap" data-node-id="207:987" data-name="Frame">
              <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="207:988" data-ui-type="label">{data.englishReport || "No document added"}</p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="207:989" data-ui-type="caption"><FlowText text="&#xA;                Overall 6.5 · 14 Nov 2026&#xA;              "/></p>
            </div>
            <IconEye className="relative shrink-0 size-[16px]"/>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="207:993" data-name="Hairline"/>
        <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="207:994" data-name="Item · Arif’s confirmation">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="207:995" data-name="Frame">
            <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[24px]" data-node-id="207:996" data-verification-done={checks[3]} data-name="Frame">
              <div className="relative shrink-0 size-[13px]" data-node-id="207:997" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative" data-node-id="207:999" data-name="Frame">
              <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:1000" data-ui-type="body-strong"><FlowText text="&#xA;                Arif’s confirmation&#xA;              "/></p>
              <p className="font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] w-[min-content]" data-node-id="207:1001" data-ui-type="caption"><FlowText text="&#xA;                Confirm your friend wants advice (local demo)&#xA;              "/></p>
            </div>
            <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-brand,#323d86)] whitespace-nowrap" data-node-id="207:1002" data-ui-type="label">{data.leadConfirmed === "yes" ? "Reset" : "Confirm"}</p>
          </div>
          <div className="content-stretch flex gap-[8px] items-center overflow-clip pl-[36px] relative shrink-0" data-node-id="207:1003" data-name="Frame">
            <div className="relative shrink-0 size-[14px]" data-node-id="207:1004" data-name="Icon/phone">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
            </div>
            <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-success,#15803d)] whitespace-nowrap" data-node-id="207:1007" data-ui-type="caption">{data.leadConfirmed === "yes" ? "Confirmed locally · demo" : "Confirmation needed"}</p>
          </div>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="207:1008" data-name="Hairline"/>
        <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="207:1009" data-name="Item · Study plan">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="207:1010" data-name="Frame">
            <div className="bg-[var(--color-bg-page,#faf8f6)] border-[1.5px] border-[var(--color-border-strong,#c9c6d4)] border-solid relative rounded-[12px] shrink-0 size-[24px]" data-node-id="207:1011" data-verification-done={checks[4]} data-name="Frame"/>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative" data-node-id="207:1012" data-name="Frame">
              <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:1013" data-ui-type="body-strong"><FlowText text="&#xA;                Study plan&#xA;              "/></p>
              <p className="font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] w-[min-content]" data-node-id="207:1014" data-ui-type="caption"><FlowText text="&#xA;                Intake and how he’ll fund his studies&#xA;              "/></p>
            </div>
          </div>
          <div className="content-stretch flex gap-[10px] items-start overflow-clip pl-[36px] relative shrink-0 w-full" data-node-id="207:1015" data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="207:1016" data-name="Frame">
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="207:1017" data-ui-type="caption"><FlowText text="&#xA;                Intake&#xA;              "/></p>
              <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[6px] h-[44px] items-center overflow-clip pl-[12px] pr-[10px] relative rounded-[12px] shrink-0 w-full" data-node-id="207:1018" data-name="Frame">
                <FlowInput field="intake" label="Intake" initial="Sep 2027" className="min-w-0 flex-1"/>
                <IconChevronDown className="relative shrink-0 size-[16px]"/>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="207:1022" data-name="Frame">
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="207:1023" data-ui-type="caption"><FlowText text="&#xA;                Yearly budget&#xA;              "/></p>
              <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-accent,#ea6d28)] border-solid content-stretch flex gap-[6px] h-[44px] items-center overflow-clip pl-[12px] pr-[10px] relative rounded-[12px] shrink-0 w-full" data-node-id="207:1024" data-name="Frame">
                <FlowInput field="budget" label="Yearly budget" initial="" className="[word-break:break-word] flex-[1_0_0] font-medium leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-tertiary,#9895aa)]"/>
                <IconChevronDown className="relative shrink-0 size-[16px]"/>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="207:1028" data-name="Hairline"/>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pt-[18px] px-[20px] relative shrink-0 w-full" data-node-id="207:1029" data-name="Privacy">
        <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="207:1030" data-name="Frame">
          <IconLock className="relative shrink-0 size-[14px]"/>
          <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[17px] min-w-px relative text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="207:1034" data-ui-type="caption"><FlowText text="&#xA;            Only Arif’s BHE Uni advisor can open these files. They’re deleted 90 days after a decision.&#xA;          "/></p>
        </div>
      </div>
      <div className="absolute bg-[var(--color-bg-page,#faf8f6)] border-[var(--color-border-default,#e5e2eb)] border-solid border-t bottom-0 content-stretch flex flex-col gap-[8px] items-center left-0 overflow-clip pb-[34px] pt-[14px] px-[20px] right-0" data-node-id="207:1035" data-name="Sticky CTA">
        <a className="bg-[var(--color-bg-brand,rgba(40,50,112,0.35))] content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="207:1036" aria-disabled={!ready} data-name="Button · Submit for verification" data-ui-button="primary">
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="207:1037" data-ui-type="body-strong"><FlowText text="&#xA;            Submit for verification&#xA;          "/></p>
        </a>
        <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="207:1038" data-ui-type="caption">{ready ? "All checks complete · ready to submit" : "Complete all five checks to submit"}</p>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="207:1039" data-name="Home Indicator"/>
    </div>);
}
