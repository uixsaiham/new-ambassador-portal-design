import { FlowTimeline } from "../flow-runtime";
import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconLock = "/app/v3/assets/ad1895b3-bd23-4b2c-90a2-1206a10f2576.svg";
const imgIconLink = "/app/v3/assets/7db00540-3263-46b1-8eed-19bf77123c84.svg";
const imgWiFi = "/app/v3/assets/ff3ab39b-0b70-4a3d-8a6b-78837d3c90eb.svg";
const imgIconChevronLeft = "/app/v3/assets/8ca15750-ee55-49bc-9ea0-f7f088dd71da.svg";
const imgIconPhone = "/app/v3/assets/e821d862-c7f8-43f7-a206-ccd4e96a9bb4.svg";
const imgIconCheck = "/app/v3/assets/b29f1234-3e63-49ad-83bc-a37740910adc.svg";
const imgIconWhatsapp = "/app/v3/assets/c8317eda-2814-438b-bcdf-6720ec6a51e9.svg";
const imgEllipse = "/app/v3/assets/39b29e3c-5c59-4c96-8ca2-f7d530955ac5.svg";
const imgEllipse1 = "/app/v3/assets/e044db2e-5395-4643-b5ff-965d8d22fa16.svg";
const imgEllipse2 = "/app/v3/assets/71ad1ccf-5614-4e4a-9be4-eef4f9c9e6cb.svg";
const imgEllipse3 = "/app/v3/assets/51946d35-97fb-42dc-bf38-b4d187bc5fa2.svg";
const imgEllipse4 = "/app/v3/assets/6cd0d09d-713e-4532-890d-b9036b20da34.svg";
const imgEllipse5 = "/app/v3/assets/f926230b-67b2-4a6d-8dac-e41fb620aa32.svg";
function IconLock({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:123" data-name="Icon/lock">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock}/>
    </div>);
}
function IconLink({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:50" data-name="Icon/link">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLink}/>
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
export default function ReferralDetail() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start pb-[48px] relative size-full" data-node-id="182:860" data-name="Referral detail">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="182:879" data-name="Header">
        <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="182:880" data-name="Back">
          <div className="relative shrink-0 size-[20px]" data-node-id="182:881" data-name="Icon/chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
          </div>
        </button>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="182:883" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:884" data-ui-type="body-strong"><FlowText text="&#xA;            Referral&#xA;          "/></p>
        </div>
        <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="182:885" data-name="Call advisor">
          <div className="relative shrink-0 size-[20px]" data-node-id="182:886" data-name="Icon/phone">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pt-[16px] px-[20px] relative shrink-0 w-full" data-node-id="182:889" data-name="Identity">
        <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="182:890" data-name="Frame">
          <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex items-center justify-center overflow-clip relative rounded-[30px] shrink-0 size-[60px]" data-node-id="182:891" data-name="Frame">
            <p className="[word-break:break-word] font-bold leading-[24px] relative shrink-0 text-[17px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[-0.1px] whitespace-nowrap" data-node-id="182:892" data-ui-type="h3"><FlowText text="&#xA;              RI&#xA;            "/></p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="182:893" data-name="Frame">
            <p className="font-extrabold leading-[31px] relative shrink-0 text-[26px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.65px] w-full" data-node-id="182:894" data-ui-type="h1"><FlowText text="&#xA;              Rafiul Islam&#xA;            "/></p>
            <p className="font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] w-full" data-node-id="182:895" data-ui-type="body"><FlowText text="&#xA;              MSc Data Science · Northbridge University&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="182:896" data-name="Frame">
          <IconLink className="relative shrink-0 size-[13px]"/>
          <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="182:900" data-ui-type="caption"><FlowText text="&#xA;            Referred via your link · 22 Nov&#xA;          "/></p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[28px] pt-[24px] px-[20px] relative shrink-0 w-full" data-node-id="182:901" data-name="Stage">
        <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="182:902" data-name="Tracker">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="182:903" data-name="Frame">
            <div className="content-stretch flex h-[31px] items-center overflow-clip relative shrink-0 w-full" data-node-id="182:904" data-name="Frame">
              <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]" data-node-id="182:905" data-name="Frame">
                <div className="relative shrink-0 size-[12px]" data-node-id="182:906" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
                </div>
              </div>
              <div className="bg-[var(--color-bg-brand,#283270)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="182:908" data-name="Rectangle"/>
            </div>
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:909" data-ui-type="caption"><FlowText text="&#xA;              Enquired&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip relative" data-node-id="182:910" data-name="Frame">
            <div className="content-stretch flex h-[31px] items-center overflow-clip relative shrink-0 w-full" data-node-id="182:911" data-name="Frame">
              <div className="bg-[var(--color-bg-brand,#283270)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="182:912" data-name="Rectangle"/>
              <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]" data-node-id="182:913" data-name="Frame">
                <div className="relative shrink-0 size-[12px]" data-node-id="182:914" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
                </div>
              </div>
              <div className="bg-[var(--color-bg-brand,#283270)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="182:916" data-name="Rectangle"/>
            </div>
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:917" data-ui-type="caption"><FlowText text="&#xA;              Potential&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip relative" data-node-id="182:918" data-name="Frame">
            <div className="content-stretch flex h-[31px] items-center overflow-clip relative shrink-0 w-full" data-node-id="182:919" data-name="Frame">
              <div className="bg-[var(--color-bg-brand,#283270)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="182:920" data-name="Rectangle"/>
              <div className="bg-[var(--color-bg-accent,#ea6d28)] relative rounded-[10px] shadow-[0px_0px_0px_5px_rgba(234,109,40,0.25)] shrink-0 size-[20px]" data-node-id="182:921" data-name="Frame"/>
              <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="182:922" data-name="Rectangle"/>
            </div>
            <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#ea6d28)] whitespace-nowrap" data-node-id="182:923" data-ui-type="caption"><FlowText text="&#xA;              Applied&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip relative" data-node-id="182:924" data-name="Frame">
            <div className="content-stretch flex h-[31px] items-center overflow-clip relative shrink-0 w-full" data-node-id="182:925" data-name="Frame">
              <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="182:926" data-name="Rectangle"/>
              <div className="bg-[var(--color-bg-page,#faf8f6)] border-[1.5px] border-[var(--color-border-strong,#c9c6d4)] border-solid relative rounded-[10px] shrink-0 size-[20px]" data-node-id="182:927" data-name="Frame"/>
              <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="182:928" data-name="Rectangle"/>
            </div>
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="182:929" data-ui-type="caption"><FlowText text="&#xA;              Offer&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-end min-w-px overflow-clip relative" data-node-id="182:930" data-name="Frame">
            <div className="content-stretch flex h-[31px] items-center overflow-clip relative shrink-0 w-full" data-node-id="182:931" data-name="Frame">
              <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="182:932" data-name="Rectangle"/>
              <div className="bg-[var(--color-bg-page,#faf8f6)] border-[1.5px] border-[var(--color-border-strong,#c9c6d4)] border-solid relative rounded-[10px] shrink-0 size-[20px]" data-node-id="182:933" data-name="Frame"/>
            </div>
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="182:934" data-ui-type="caption"><FlowText text="&#xA;              Enrolled&#xA;            "/></p>
          </div>
        </div>
      </div>
      <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex flex-col gap-[10px] items-start overflow-clip pb-[24px] pt-[22px] px-[20px] relative shrink-0 w-full" data-node-id="182:935" data-name="Waiting on Rafiul">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="182:936" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="182:937" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="182:938" data-ui-type="overline"><FlowText text="&#xA;            WAITING ON RAFIUL&#xA;          "/></p>
        </div>
        <p className="[word-break:break-word] font-extrabold leading-[28px] relative shrink-0 text-[22px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.33px] whitespace-nowrap" data-node-id="182:939" data-ui-type="h2"><FlowText text="&#xA;          IELTS certificate&#xA;        "/></p>
        <p className="[word-break:break-word] font-normal leading-[21px] min-w-full relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="182:940" data-ui-type="body"><FlowText text="&#xA;          Admissions asked on 10 Dec. Their review takes 3–5 working days once it’s uploaded.&#xA;        "/></p>
        <div className="content-stretch flex gap-[14px] items-center overflow-clip pt-[6px] relative shrink-0" data-node-id="182:941" data-name="Frame">
          <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex gap-[8px] items-center justify-center overflow-clip pl-[14px] pr-[16px] py-[9px] relative rounded-[999px] shrink-0" data-node-id="182:942" data-name="Button · Remind on WhatsApp" data-ui-button="text">
            <div className="relative shrink-0 size-[15px]" data-node-id="182:943" data-name="Icon/whatsapp">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWhatsapp}/>
            </div>
            <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap" data-node-id="182:946" data-ui-type="label"><FlowText text="&#xA;              Remind on WhatsApp&#xA;            "/></p>
          </div>
          <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="182:947" data-name="Frame">
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="182:948" data-ui-type="caption"><FlowText text="&#xA;              Last nudged 2 days ago&#xA;            "/></p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pt-[30px] px-[20px] relative shrink-0 w-full" data-node-id="182:949" data-name="Timeline"><FlowTimeline>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="182:950" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="182:951" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="182:952" data-ui-type="overline"><FlowText text="&#xA;            TIMELINE&#xA;          "/></p>
        </div>
        <div className="h-[16px] relative shrink-0 w-[10px]" data-node-id="182:953" data-name="Gap"/>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="182:954" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start overflow-clip relative shrink-0 w-[62px] whitespace-nowrap" data-node-id="182:955" data-name="Frame">
            <p className="font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="182:956" data-ui-type="label"><FlowText text="&#xA;              10 Dec&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="182:957" data-ui-type="caption"><FlowText text="&#xA;              3:20 PM&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip pt-[4px] relative self-stretch shrink-0" data-node-id="182:958" data-name="Frame">
            <div className="relative shrink-0 size-[10px]" data-node-id="182:959" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
            </div>
            <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] min-h-px relative w-px" data-node-id="182:960" data-name="Rectangle"/>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pb-[22px] relative" data-node-id="182:961" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:962" data-ui-type="body-strong"><FlowText text="&#xA;              Documents requested&#xA;            "/></p>
            <p className="font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="182:963" data-ui-type="caption"><FlowText text="&#xA;              IELTS certificate&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="182:964" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start overflow-clip relative shrink-0 w-[62px] whitespace-nowrap" data-node-id="182:965" data-name="Frame">
            <p className="font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="182:966" data-ui-type="label"><FlowText text="&#xA;              2 Dec&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="182:967" data-ui-type="caption"><FlowText text="&#xA;              1:15 PM&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip pt-[4px] relative self-stretch shrink-0" data-node-id="182:968" data-name="Frame">
            <div className="relative shrink-0 size-[10px]" data-node-id="182:969" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1}/>
            </div>
            <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] min-h-px relative w-px" data-node-id="182:970" data-name="Rectangle"/>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pb-[22px] relative" data-node-id="182:971" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:972" data-ui-type="body-strong"><FlowText text="&#xA;              Application submitted&#xA;            "/></p>
            <p className="font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="182:973" data-ui-type="caption"><FlowText text="&#xA;              Sent to Northbridge University&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="182:974" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start overflow-clip relative shrink-0 w-[62px] whitespace-nowrap" data-node-id="182:975" data-name="Frame">
            <p className="font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="182:976" data-ui-type="label"><FlowText text="&#xA;              25 Nov&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="182:977" data-ui-type="caption"><FlowText text="&#xA;              10:00 AM&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip pt-[4px] relative self-stretch shrink-0" data-node-id="182:978" data-name="Frame">
            <div className="relative shrink-0 size-[10px]" data-node-id="182:979" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2}/>
            </div>
            <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] min-h-px relative w-px" data-node-id="182:980" data-name="Rectangle"/>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pb-[22px] relative" data-node-id="182:981" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:982" data-ui-type="body-strong"><FlowText text="&#xA;              Potential&#xA;            "/></p>
            <p className="font-normal leading-[0] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="182:983" data-ui-type="caption">
              <span className="leading-[17px]"><FlowText text="Documents verified · "/></span>
              <span className="leading-[17px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="leading-[17px]"><FlowText text="300 added"/></span>
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="182:984" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start overflow-clip relative shrink-0 w-[62px] whitespace-nowrap" data-node-id="182:985" data-name="Frame">
            <p className="font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="182:986" data-ui-type="label"><FlowText text="&#xA;              23 Nov&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="182:987" data-ui-type="caption"><FlowText text="&#xA;              4:30 PM&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip pt-[4px] relative self-stretch shrink-0" data-node-id="182:988" data-name="Frame">
            <div className="relative shrink-0 size-[10px]" data-node-id="182:989" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3}/>
            </div>
            <div className="bg-[var(--color-border-default,#e5e2eb)] flex-[1_0_0] min-h-px relative w-px" data-node-id="182:990" data-name="Rectangle"/>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pb-[22px] relative" data-node-id="182:991" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:992" data-ui-type="body-strong"><FlowText text="&#xA;              Advisor call&#xA;            "/></p>
            <p className="font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="182:993" data-ui-type="caption"><FlowText text="&#xA;              Eligible for Masters 2027&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="182:994" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start overflow-clip relative shrink-0 w-[62px] whitespace-nowrap" data-node-id="182:995" data-name="Frame">
            <p className="font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="182:996" data-ui-type="label"><FlowText text="&#xA;              22 Nov&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="182:997" data-ui-type="caption"><FlowText text="&#xA;              9:42 AM&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip pt-[4px] relative self-stretch shrink-0" data-node-id="182:998" data-name="Frame">
            <div className="relative shrink-0 size-[10px]" data-node-id="182:999" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3}/>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="182:1000" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:1001" data-ui-type="body-strong"><FlowText text="&#xA;              Enquiry via your link&#xA;            "/></p>
          </div>
        </div>
      </FlowTimeline></div>
      <div className="content-stretch flex flex-col items-start overflow-clip pt-[30px] px-[20px] relative shrink-0 w-full" data-node-id="182:1002" data-name="Rewards">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="182:1003" data-name="Hairline"/>
        <div className="h-[20px] relative shrink-0 w-[10px]" data-node-id="182:1004" data-name="Gap"/>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="182:1005" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="182:1006" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="182:1007" data-ui-type="overline"><FlowText text="&#xA;            YOUR REWARDS FROM RAFIUL&#xA;          "/></p>
        </div>
        <div className="h-[8px] relative shrink-0 w-[10px]" data-node-id="182:1008" data-name="Gap"/>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip py-[14px] relative shrink-0 w-full" data-node-id="182:1009" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="182:1010" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="182:1011" data-ui-type="body-strong"><FlowText text="&#xA;              Potential&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="182:1012" data-ui-type="caption"><FlowText text="&#xA;              Verified lead · added 25 Nov&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col gap-[2px] items-end overflow-clip relative shrink-0" data-node-id="182:1013" data-name="Frame">
            <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:1014" data-ui-type="body-strong">
              <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="leading-[21px]">300</span>
            </p>
            <div className="content-stretch flex gap-[5px] items-center overflow-clip relative shrink-0" data-node-id="182:1015" data-name="Frame">
              <div className="relative shrink-0 size-[6px]" data-node-id="182:1016" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse4}/>
              </div>
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="182:1017" data-ui-type="caption"><FlowText text="&#xA;                Available&#xA;              "/></p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip py-[14px] relative shrink-0 w-full" data-node-id="182:1018" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="182:1019" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="182:1020" data-ui-type="body-strong"><FlowText text="&#xA;              Successful enrolment&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="182:1021" data-ui-type="caption"><FlowText text="&#xA;              Unlocks when Rafiul enrols&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col gap-[2px] items-end overflow-clip relative shrink-0" data-node-id="182:1022" data-name="Frame">
            <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="182:1023" data-ui-type="body-strong">
              <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="leading-[21px]">25,000</span>
            </p>
            <div className="content-stretch flex gap-[5px] items-center overflow-clip relative shrink-0" data-node-id="182:1024" data-name="Frame">
              <div className="relative shrink-0 size-[6px]" data-node-id="182:1025" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse5}/>
              </div>
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="182:1026" data-ui-type="caption"><FlowText text="&#xA;                Locked&#xA;              "/></p>
            </div>
          </div>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="182:1027" data-name="Hairline"/>
        <div className="[word-break:break-word] content-stretch flex items-start overflow-clip pt-[14px] relative shrink-0 w-full" data-node-id="182:1028" data-name="Frame">
          <p className="flex-[1_0_0] font-normal leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="182:1029" data-ui-type="body"><FlowText text="&#xA;            Total from Rafiul&#xA;          "/></p>
          <p className="font-extrabold leading-[0] relative shrink-0 text-[17px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[-0.1px] whitespace-nowrap" data-node-id="182:1030" data-ui-type="h3">
            <span className="font-bold leading-[24px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
              ৳
            </span>
            <span className="leading-[24px]">25,300</span>
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pt-[26px] px-[20px] relative shrink-0 w-full" data-node-id="182:1031" data-name="Privacy">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="182:1032" data-name="Frame">
          <IconLock className="relative shrink-0 size-[13px]"/>
          <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="182:1036" data-ui-type="caption"><FlowText text="&#xA;            Rafiul’s contact details stay private to him and his advisor.&#xA;          "/></p>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="182:1037" data-name="Home Indicator"/>
    </div>);
}
