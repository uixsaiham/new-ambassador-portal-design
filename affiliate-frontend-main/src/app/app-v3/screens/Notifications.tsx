import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgWiFi = "/app/v3/assets/8ecbc007-3f90-4811-bf0d-d6ca793d96f8.svg";
const imgIconChevronLeft = "/app/v3/assets/c1a2faf5-86bf-4577-800b-4f555256ea9f.svg";
const imgIconWallet = "/app/v3/assets/1150736f-2d59-4e82-905b-9504ac46b0f3.svg";
const imgEllipse = "/app/v3/assets/b12df139-09d9-413a-ae18-8df7bc9589fa.svg";
const imgIconFileAlert = "/app/v3/assets/4460bba4-4730-4ba7-8b09-14cf3c424e23.svg";
const imgIconWhatsapp = "/app/v3/assets/ee4d20d8-d807-474d-a646-7c21ff2d92e3.svg";
const imgIconGraduationCap = "/app/v3/assets/c411bd8e-5ee9-4172-a072-151705442473.svg";
const imgIconUsers = "/app/v3/assets/bb8bc0d5-e175-418e-a33f-170d297c62f8.svg";
const imgIconMegaphone = "/app/v3/assets/1d3d99dc-716d-43cf-8bbd-94d6f2586651.svg";
const imgIconAward = "/app/v3/assets/f0d6e61d-4129-4ee8-95bd-e87d7f7539b4.svg";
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
export default function Notifications() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start pb-[48px] relative size-full" data-node-id="185:858" data-name="Notifications">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="185:877" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="185:878" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="185:879" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="185:881" data-name="Frame"/>
        <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-brand,#323d86)] whitespace-nowrap" data-node-id="185:882" data-ui-type="label"><FlowText text="&#xA;          Mark all read&#xA;        "/></p>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[18px] pt-[12px] px-[20px] relative shrink-0 w-full" data-node-id="185:883" data-name="Title">
        <p className="[word-break:break-word] font-extrabold leading-[34px] relative shrink-0 text-[28px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.7px] w-full" data-node-id="185:884" data-ui-type="h1"><FlowText text="&#xA;          Notifications&#xA;        "/></p>
      </div>
      <div className="[word-break:break-word] content-stretch flex gap-[8px] items-start leading-[18px] overflow-clip pb-[8px] px-[20px] relative shrink-0 text-[13px] w-full whitespace-nowrap" data-node-id="185:885" data-name="Filters">
        <div className="bg-[var(--color-text-primary,#1a1832)] content-stretch flex gap-[6px] items-start overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-node-id="185:886" data-name="Frame">
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-inverse,white)]" data-node-id="185:887"><FlowText text="&#xA;            All&#xA;          "/></p>
          <p className="font-medium relative shrink-0 text-[color:var(--color-text-inverse,rgba(255,255,255,0.6))]" data-node-id="185:888">
            7
          </p>
        </div>
        <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[6px] items-start overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-node-id="185:889" data-name="Frame">
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)]" data-node-id="185:890"><FlowText text="&#xA;            Money&#xA;          "/></p>
          <p className="font-medium relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="185:891">
            2
          </p>
        </div>
        <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[6px] items-start overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-node-id="185:892" data-name="Frame">
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)]" data-node-id="185:893"><FlowText text="&#xA;            Referrals&#xA;          "/></p>
          <p className="font-medium relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="185:894">
            3
          </p>
        </div>
        <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[6px] items-start overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-node-id="185:895" data-name="Frame">
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)]" data-node-id="185:896"><FlowText text="&#xA;            Campaigns&#xA;          "/></p>
          <p className="font-medium relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="185:897">
            2
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pt-[20px] px-[20px] relative shrink-0 w-full" data-node-id="185:898" data-name="Today">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="185:899" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="185:900" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="185:901" data-ui-type="overline"><FlowText text="&#xA;            TODAY&#xA;          "/></p>
        </div>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="185:902" data-name="Gap"/>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="185:903" data-name="Notif · ৳1,500">
          <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[40px]" data-node-id="185:904" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="185:905" data-name="Icon/wallet">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-normal gap-[4px] items-start min-w-px overflow-clip relative text-left" data-node-id="185:909" data-name="Frame">
            <p className="leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] w-full" data-node-id="185:910" data-ui-type="body">
              <span className="font-bold leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="font-bold leading-[21px] text-[14px]">1,500</span>
              <span className="leading-[21px] text-[14px]"><FlowText text=" reached your bKash account."/></span>
            </p>
            <p className="leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] w-full" data-node-id="185:911" data-ui-type="caption"><FlowText text="&#xA;              Request REQ-10582 · TrxID 9KX4A2B7QH&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-end overflow-clip relative shrink-0" data-node-id="185:912" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] text-left whitespace-nowrap" data-node-id="185:913" data-ui-type="caption"><FlowText text="&#xA;              2:05 PM&#xA;            "/></p>
            <div className="relative shrink-0 size-[8px]" data-node-id="185:914" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
            </div>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:915" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="185:916" data-name="Notif · Rafiul">
          <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[40px]" data-node-id="185:917" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="185:918" data-name="Icon/file-alert">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="185:921" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[0] min-w-full relative shrink-0 text-[0px] text-[color:var(--color-text-primary,#1a1832)] text-left w-[min-content]" data-node-id="185:922">
              <span className="font-bold leading-[21px] text-[14px]"><FlowText text="Rafiul"/></span>
              <span className="leading-[21px] text-[14px]"><FlowText text=" needs to upload his IELTS certificate."/></span>
            </p>
            <p className="[word-break:break-word] font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] text-left w-[min-content]" data-node-id="185:923" data-ui-type="caption"><FlowText text="&#xA;              Admissions review can’t start without it.&#xA;            "/></p>
            <div className="border border-[var(--color-border-strong,#c9c6d4)] border-solid content-stretch flex gap-[6px] items-center overflow-clip pl-[12px] pr-[14px] py-[7px] relative rounded-[999px] shrink-0" data-node-id="185:924" data-name="Frame">
              <div className="relative shrink-0 size-[14px]" data-node-id="185:925" data-name="Icon/whatsapp">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWhatsapp}/>
              </div>
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-primary,#1a1832)] text-left whitespace-nowrap" data-node-id="185:928" data-ui-type="caption"><FlowText text="&#xA;                Remind Rafiul&#xA;              "/></p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-end overflow-clip relative shrink-0" data-node-id="185:929" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] text-left whitespace-nowrap" data-node-id="185:930" data-ui-type="caption"><FlowText text="&#xA;              3:20 PM&#xA;            "/></p>
            <div className="relative shrink-0 size-[8px]" data-node-id="185:931" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
            </div>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:932" data-name="Hairline"/>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pt-[20px] px-[20px] relative shrink-0 w-full" data-node-id="185:933" data-name="Yesterday">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="185:934" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="185:935" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="185:936" data-ui-type="overline"><FlowText text="&#xA;            YESTERDAY&#xA;          "/></p>
        </div>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="185:937" data-name="Gap"/>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="185:938" data-name="Notif · Tasnia">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[40px]" data-node-id="185:939" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="185:940" data-name="Icon/graduation-cap">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconGraduationCap}/>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="185:943" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-primary,#1a1832)] text-left w-full" data-node-id="185:944">
              <span className="font-bold leading-[21px] text-[14px]"><FlowText text="Tasnia"/></span>
              <span className="leading-[21px] text-[14px]"><FlowText text=" received an offer from Northbridge University."/></span>
            </p>
          </div>
          <div className="content-stretch flex flex-col items-end overflow-clip relative shrink-0" data-node-id="185:945" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] text-left whitespace-nowrap" data-node-id="185:946" data-ui-type="caption"><FlowText text="&#xA;              6:48 PM&#xA;            "/></p>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:947" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="185:948" data-name="Notif · Arif">
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[40px]" data-node-id="185:949" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="185:950" data-name="Icon/users">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUsers}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-normal gap-[4px] items-start min-w-px overflow-clip relative text-left" data-node-id="185:955" data-name="Frame">
            <p className="leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-primary,#1a1832)] w-full" data-node-id="185:956">
              <span className="font-bold leading-[21px] text-[14px]"><FlowText text="Arif"/></span>
              <span className="leading-[21px] text-[14px]"><FlowText text=" enquired through your link."/></span>
            </p>
            <p className="leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] w-full" data-node-id="185:957" data-ui-type="caption"><FlowText text="&#xA;              Engineering 2027 · Riverside Tech&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col items-end overflow-clip relative shrink-0" data-node-id="185:958" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] text-left whitespace-nowrap" data-node-id="185:959" data-ui-type="caption"><FlowText text="&#xA;              11:05 AM&#xA;            "/></p>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:960" data-name="Hairline"/>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pt-[20px] px-[20px] relative shrink-0 w-full" data-node-id="185:961" data-name="Earlier">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="185:962" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="185:963" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="185:964" data-ui-type="overline"><FlowText text="&#xA;            EARLIER&#xA;          "/></p>
        </div>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="185:965" data-name="Gap"/>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="185:966" data-name="Notif · +৳500">
          <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[40px]" data-node-id="185:967" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="185:968" data-name="Icon/wallet">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-normal gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="185:972" data-name="Frame">
            <p className="leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] w-full" data-node-id="185:973" data-ui-type="body">
              <span className="font-bold leading-[21px] text-[14px]">+</span>
              <span className="font-bold leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="font-bold leading-[21px] text-[14px]">500</span>
              <span className="leading-[21px] text-[14px]"><FlowText text=" — Sadia Akter qualified."/></span>
            </p>
            <p className="leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] w-full" data-node-id="185:974" data-ui-type="caption"><FlowText text="&#xA;              Added to your available balance&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col items-end overflow-clip relative shrink-0" data-node-id="185:975" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="185:976" data-ui-type="caption"><FlowText text="&#xA;              29 Nov&#xA;            "/></p>
          </div>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:977" data-name="Hairline"/>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="185:978" data-name="Notif · Westmoor MBA">
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[40px]" data-node-id="185:979" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="185:980" data-name="Icon/megaphone">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMegaphone}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-normal gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="185:984" data-name="Frame">
            <p className="leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-primary,#1a1832)] w-full" data-node-id="185:985">
              <span className="font-bold leading-[21px] text-[14px]"><FlowText text="Westmoor MBA"/></span>
              <span className="leading-[21px] text-[14px]"><FlowText text=" closes in 14 days."/></span>
            </p>
            <p className="leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] w-full" data-node-id="185:986" data-ui-type="caption"><FlowText text="&#xA;              A good fit for friends finishing BBA this year&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col items-end overflow-clip relative shrink-0" data-node-id="185:987" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="185:988" data-ui-type="caption"><FlowText text="&#xA;              26 Nov&#xA;            "/></p>
          </div>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:989" data-name="Hairline"/>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="185:990" data-name="Notif · 9 more">
          <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[40px]" data-node-id="185:991" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="185:992" data-name="Icon/award">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconAward}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-normal gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="185:995" data-name="Frame">
            <p className="leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-primary,#1a1832)] w-full" data-node-id="185:996">
              <span className="font-bold leading-[21px] text-[14px]"><FlowText text="9 more"/></span>
              <span className="leading-[21px] text-[14px]"><FlowText text=" qualified referrals to reach Silver."/></span>
            </p>
            <p className="leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] w-full" data-node-id="185:997" data-ui-type="caption"><FlowText text="&#xA;              Silver adds 10% to every reward&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col items-end overflow-clip relative shrink-0" data-node-id="185:998" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="185:999" data-ui-type="caption"><FlowText text="&#xA;              20 Nov&#xA;            "/></p>
          </div>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:1000" data-name="Hairline"/>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="185:1001" data-name="Home Indicator"/>
    </div>);
}
