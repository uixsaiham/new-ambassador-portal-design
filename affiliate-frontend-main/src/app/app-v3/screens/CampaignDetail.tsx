import { FlowValue } from "../flow-runtime";
import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgWiFi = "/app/v3/assets/b21991aa-d2f4-4e08-9f02-caddd0fdb676.svg";
const imgHero = "/app/v3/assets/5aa1a897-85fd-4a94-85b6-7156e79c9006.png";
const imgIconChevronLeft = "/app/v3/assets/ea7dd5ae-be41-4fd5-a46b-65163bc35592.svg";
const imgIconShare = "/app/v3/assets/0c2accf7-1c5a-4cd4-bca4-1cb2e45cd6a8.svg";
const imgIconClock = "/app/v3/assets/14e01f0b-c512-4a28-9097-2b55fa176bf6.svg";
const imgEllipse = "/app/v3/assets/5129d678-54c1-448d-95e5-2571401279c0.svg";
const imgEllipse1 = "/app/v3/assets/099501c9-94d8-4394-bb0d-7e884310bb48.svg";
const imgEllipse2 = "/app/v3/assets/f52af05e-cc00-46da-a1c0-5bb6b4a9b0f1.svg";
const imgIconCheck = "/app/v3/assets/298d689d-c24d-4ac4-9e9c-67df0f98a90e.svg";
const imgIconCopy = "/app/v3/assets/784ecc0d-36d7-40dd-a86b-bac5f2f295eb.svg";
const imgIconShare1 = "/app/v3/assets/ac546f6f-5895-48ae-bdc8-43371ccc865e.svg";
type StatusBarProps = {
    className?: string;
    theme?: "Dark";
};
function StatusBar({ className, theme = "Dark" }: StatusBarProps) {
    return (<div className={className || "content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative w-[402px]"} data-node-id="109:595">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px overflow-clip relative" data-node-id="109:596" data-name="Left">
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-white tracking-[-0.17px] whitespace-nowrap" data-node-id="109:597" data-ui-type="h3">
          9:41
        </p>
      </div>
      <div className="bg-black h-[37px] relative rounded-[18.5px] shrink-0 w-[125px]" data-node-id="109:598" data-name="Dynamic Island"/>
      <div className="content-stretch flex flex-[1_0_0] gap-[7px] items-center justify-center min-w-px overflow-clip relative" data-node-id="109:599" data-name="Right">
        <div className="content-stretch flex gap-[2px] items-end overflow-clip relative shrink-0" data-node-id="109:600" data-name="Cellular">
          <div className="bg-white h-[4px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:601" data-name="Rectangle"/>
          <div className="bg-white h-[6.5px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:602" data-name="Rectangle"/>
          <div className="bg-white h-[9px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:603" data-name="Rectangle"/>
          <div className="bg-white h-[11.5px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:604" data-name="Rectangle"/>
        </div>
        <div className="h-[12px] relative shrink-0 w-[16px]" data-node-id="109:605" data-name="Wi-Fi">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWiFi}/>
        </div>
        <div className="content-stretch flex gap-[1.5px] items-center overflow-clip relative shrink-0" data-node-id="109:609" data-name="Battery">
          <div className="border border-[rgba(255,255,255,0.38)] border-solid content-stretch flex h-[12.5px] items-start overflow-clip p-[2px] relative rounded-[4px] shrink-0 w-[25px]" data-node-id="109:610" data-name="Body">
            <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[2.2px]" data-node-id="109:611" data-name="Level"/>
          </div>
          <div className="bg-[rgba(255,255,255,0.4)] h-[4px] relative rounded-[1px] shrink-0 w-[1.5px]" data-node-id="109:612" data-name="Cap"/>
        </div>
      </div>
    </div>);
}
export default function CampaignDetail() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start pb-[130px] relative size-full" data-node-id="179:653" data-name="Campaign detail">
      <div className="h-[340px] overflow-clip relative shrink-0 w-full" data-node-id="179:654" data-name="Hero">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-full left-[-30.64%] max-w-none top-0 w-[130.77%]" src={imgHero}/>
        </div>
        <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0.45)] h-[120px] left-0 to-[rgba(0,0,0,0)] top-0 w-[390px]" data-node-id="179:655" data-name="Rectangle"/>
        <StatusBar className="absolute content-stretch flex h-[54px] items-center left-0 pt-[2px] px-[16px] top-0 w-[390px]"/>
        <div className="absolute content-stretch flex gap-[10px] h-[40px] items-start left-[24px] overflow-clip top-[58px] w-[342px]" data-node-id="179:674" data-name="Frame">
          <button className="bg-[var(--color-bg-surface,white)] content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.12)] shrink-0 size-[40px]" data-node-id="179:675" data-name="Back">
            <div className="relative shrink-0 size-[20px]" data-node-id="179:676" data-name="Icon/chevron-left">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronLeft}/>
            </div>
          </button>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="179:678" data-name="Frame"/>
          <a className="bg-[var(--color-bg-surface,white)] content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.12)] shrink-0 size-[40px]" data-node-id="179:679" data-name="Share">
            <div className="relative shrink-0 size-[20px]" data-node-id="179:680" data-name="Icon/share">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShare}/>
            </div>
          </a>
        </div>
        <div className="absolute bg-[var(--color-bg-surface,white)] content-stretch flex gap-[6px] items-center left-[24px] overflow-clip pl-[10px] pr-[12px] py-[6px] rounded-[999px] top-[291px]" data-node-id="179:685" data-name="Frame">
          <div className="relative shrink-0 size-[13px]" data-node-id="179:686" data-name="Icon/clock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="179:689" data-ui-type="caption"><FlowValue field="campaignDays" fallback="36 days left"/></p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[24px] px-[20px] relative shrink-0 w-full" data-node-id="179:690" data-name="Intro">
        <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="179:691" data-ui-type="overline"><FlowValue field="campaignUniversity" fallback="NORTHBRIDGE UNIVERSITY · MANCHESTER, UK"/></p>
        <p className="[word-break:break-word] font-extrabold leading-[31px] min-w-full relative shrink-0 text-[26px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.65px] w-[min-content]" data-node-id="179:692" data-ui-type="h1"><FlowValue field="campaignTitle" fallback="50% tuition scholarship for Masters 2027"/></p>
        <div className="content-stretch flex items-start overflow-clip pt-[14px] relative shrink-0 w-full" data-node-id="179:693" data-name="Facts">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="179:694" data-name="Frame">
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:695" data-ui-type="caption"><FlowText text="&#xA;              Intake&#xA;            "/></p>
            <p className="font-bold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:696" data-ui-type="body-strong"><FlowValue field="campaignIntake" fallback="Sep 2027"/></p>
          </div>
          <div className="bg-[var(--color-border-default,#e5e2eb)] h-[36px] relative shrink-0 w-px" data-node-id="179:697" data-name="Rectangle"/>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pl-[16px] relative whitespace-nowrap" data-node-id="179:698" data-name="Frame">
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:699" data-ui-type="caption"><FlowText text="&#xA;              Scholarship&#xA;            "/></p>
            <p className="font-bold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:700" data-ui-type="body-strong"><FlowValue field="campaignScholarship" fallback="50% tuition"/></p>
          </div>
          <div className="bg-[var(--color-border-default,#e5e2eb)] h-[36px] relative shrink-0 w-px" data-node-id="179:701" data-name="Rectangle"/>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pl-[16px] relative whitespace-nowrap" data-node-id="179:702" data-name="Frame">
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:703" data-ui-type="caption"><FlowText text="&#xA;              Closes&#xA;            "/></p>
            <p className="font-bold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:704" data-ui-type="body-strong"><FlowValue field="campaignCloses" fallback="15 Jan"/></p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip pt-[32px] px-[20px] relative shrink-0 w-full" data-node-id="179:705" data-name="What you earn">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="179:706" data-name="Hairline"/>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="179:707" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="179:708" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="179:709" data-ui-type="overline"><FlowText text="&#xA;            WHAT YOU EARN&#xA;          "/></p>
        </div>
        <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="179:710" data-name="Reward ladder">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="179:711" data-name="Frame">
            <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="179:712" data-name="Frame">
              <div className="relative shrink-0 size-[14px]" data-node-id="179:713" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
              </div>
              <div className="bg-[var(--color-border-strong,#c9c6d4)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="179:714" data-name="Rectangle"/>
            </div>
            <p className="[word-break:break-word] font-extrabold leading-[24px] relative shrink-0 text-[17px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.1px] whitespace-nowrap" data-node-id="179:715" data-ui-type="h3">
              —
            </p>
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="179:716" data-ui-type="caption"><FlowText text="&#xA;              Enquiry&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip relative" data-node-id="179:717" data-name="Frame">
            <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="179:718" data-name="Frame">
              <div className="bg-[var(--color-border-strong,#c9c6d4)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="179:719" data-name="Rectangle"/>
              <div className="relative shrink-0 size-[14px]" data-node-id="179:720" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1}/>
              </div>
              <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="179:721" data-name="Rectangle"/>
            </div>
            <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[17px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.1px] whitespace-nowrap" data-node-id="179:722" data-ui-type="h3">
              <span className="font-bold leading-[24px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="leading-[24px]">300</span>
            </p>
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="179:723" data-ui-type="caption"><FlowText text="&#xA;              Potential&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-end min-w-px overflow-clip relative" data-node-id="179:724" data-name="Frame">
            <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="179:725" data-name="Frame">
              <div className="bg-[var(--color-bg-accent,#ea6d28)] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="179:726" data-name="Rectangle"/>
              <div className="relative shrink-0 size-[14px]" data-node-id="179:727" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2}/>
              </div>
            </div>
            <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[17px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.1px] whitespace-nowrap" data-node-id="179:728" data-ui-type="h3">
              <span className="font-bold leading-[24px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="leading-[24px]">25,000</span>
            </p>
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="179:729" data-ui-type="caption"><FlowText text="&#xA;              Enrolled&#xA;            "/></p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-baseline overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="179:730" data-name="Frame">
          <p className="font-extrabold leading-[0] relative shrink-0 text-[22px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[-0.33px]" data-node-id="179:731" data-ui-type="h2">
            <span className="leading-[28px]"><FlowText text="Up to "/></span>
            <span className="font-bold leading-[28px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
              ৳
            </span>
            <span className="leading-[28px]">25,300</span>
          </p>
          <p className="font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="179:732" data-ui-type="body"><FlowText text="&#xA;            for each friend who enrols&#xA;          "/></p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pt-[32px] px-[20px] relative shrink-0 w-full" data-node-id="179:733" data-name="Who it’s for">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="179:734" data-name="Hairline"/>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="179:735" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="179:736" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="179:737" data-ui-type="overline"><FlowText text="&#xA;            WHO IT’S FOR&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="179:738" data-name="Frame">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-start overflow-clip p-[4px] relative rounded-[999px] shrink-0" data-node-id="179:739" data-name="Frame">
            <div className="relative shrink-0 size-[12px]" data-node-id="179:740" data-name="Icon/check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
            </div>
          </div>
          <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="179:742" data-ui-type="body"><FlowText text="&#xA;            Bachelor’s with CGPA 3.0 or above&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="179:743" data-name="Frame">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-start overflow-clip p-[4px] relative rounded-[999px] shrink-0" data-node-id="179:744" data-name="Frame">
            <div className="relative shrink-0 size-[12px]" data-node-id="179:745" data-name="Icon/check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
            </div>
          </div>
          <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="179:747" data-ui-type="body"><FlowText text="&#xA;            IELTS 6.5, no band below 6.0&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="179:748" data-name="Frame">
          <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex items-start overflow-clip p-[4px] relative rounded-[999px] shrink-0" data-node-id="179:749" data-name="Frame">
            <div className="relative shrink-0 size-[12px]" data-node-id="179:750" data-name="Icon/check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
            </div>
          </div>
          <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="179:752" data-ui-type="body"><FlowText text="&#xA;            Ready to start in September 2027&#xA;          "/></p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pt-[32px] px-[20px] relative shrink-0 w-full" data-node-id="179:753" data-name="Pitch">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="179:754" data-name="Hairline"/>
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="179:755" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="179:756" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="179:757" data-ui-type="overline"><FlowText text="&#xA;            HOW FRIENDS SAY IT BEST&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0 w-full" data-node-id="179:758" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] relative self-stretch shrink-0 w-[3px]" data-node-id="179:759" data-name="Rectangle"/>
          <p className="[word-break:break-word] flex-[1_0_0] font-medium leading-[24px] min-w-px relative text-[16px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:760" data-ui-type="body-lg"><FlowText text="&#xA;            “Northbridge is halving tuition for September Masters. Want me to connect you with an advisor? It’s free.”&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="179:761" data-name="Frame">
          <div className="relative shrink-0 size-[14px]" data-node-id="179:762" data-name="Icon/copy">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCopy}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-brand,#323d86)] whitespace-nowrap" data-node-id="179:765" data-ui-type="label"><FlowText text="&#xA;            Copy message&#xA;          "/></p>
        </div>
      </div>
      <div className="absolute bg-[var(--color-bg-page,#faf8f6)] border-[var(--color-border-default,#e5e2eb)] border-solid border-t bottom-0 content-stretch flex gap-[16px] items-center left-0 overflow-clip pb-[34px] pt-[14px] px-[20px] right-0" data-node-id="179:766" data-name="Sticky CTA">
        <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="179:767" data-name="Frame">
          <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:768" data-ui-type="caption"><FlowText text="&#xA;            You earn up to&#xA;          "/></p>
          <p className="font-extrabold leading-[0] relative shrink-0 text-[17px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.1px]" data-node-id="179:769" data-ui-type="h3">
            <span className="font-bold leading-[24px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
              ৳
            </span>
            <span className="leading-[24px]">25,300</span>
          </p>
        </div>
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex gap-[8px] items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0" data-node-id="179:770" data-name="Button · Share campaign" data-ui-button="primary">
          <div className="relative shrink-0 size-[18px]" data-node-id="179:771" data-name="Icon/share">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShare1}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="179:776" data-ui-type="body-strong"><FlowText text="&#xA;            Share campaign&#xA;          "/></p>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="179:777" data-name="Home Indicator"/>
    </div>);
}
