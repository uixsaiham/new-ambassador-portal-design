import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgWiFi = "/app/v3/assets/de4cf162-57c4-481a-827c-5d507528e34e.svg";
const imgRectangle = "/app/v3/assets/9238955a-e6f1-419d-b8ff-19e0d48bfc03.png";
const imgRectangle1 = "/app/v3/assets/5ff07936-e267-43c1-9c89-af9f43256589.png";
const imgIconSearch = "/app/v3/assets/2897d566-9a98-4590-8a0e-c7548535187a.svg";
const imgEllipse = "/app/v3/assets/9628de75-ab4a-4b94-ba4d-9df285a09f0e.svg";
const imgIconShare = "/app/v3/assets/93898ebb-02cf-4eaa-ae7a-bf501433a283.svg";
const imgIconHome = "/app/v3/assets/b216128b-a97e-4c53-bb81-391016f1adc5.svg";
const imgIconReferrals = "/app/v3/assets/af2c3fff-06a7-47db-8d04-c6848e1bcd13.svg";
const imgIconPlus = "/app/v3/assets/5b1c8361-3888-48b9-b9c6-91b5c2c714d2.svg";
const imgIconWallet = "/app/v3/assets/34c662f7-8faf-4f69-aca1-87a5c3b0b161.svg";
const imgIconProfile = "/app/v3/assets/b061a7d7-8389-4cbc-bcd3-d98210408cac.svg";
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
export default function Campaigns() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start pb-[120px] relative size-full" data-node-id="179:421" data-name="Campaigns">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="179:440" data-name="Header">
        <div className="content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip relative" data-node-id="179:441" data-name="Frame">
          <p className="[word-break:break-word] flex-[1_0_0] font-extrabold leading-[36px] min-w-px relative text-[30px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.75px]" data-node-id="179:442" data-ui-type="display"><FlowText text="&#xA;            Campaigns&#xA;          "/></p>
        </div>
        <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="179:443" data-name="Search">
          <div className="relative shrink-0 size-[20px]" data-node-id="179:444" data-name="Icon/search">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSearch}/>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[18px] px-[20px] relative shrink-0 w-full" data-node-id="179:447" data-name="Sub">
        <p className="[word-break:break-word] font-normal leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="179:448" data-ui-type="body">
          <span className="leading-[21px]"><FlowText text="12 open · "/></span>
          <span className="leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[21px]"><FlowText text="300 per verified lead, "/></span>
          <span className="leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[21px]"><FlowText text="25,000 per enrolment"/></span>
        </p>
      </div>
      <div className="[word-break:break-word] content-stretch flex gap-[8px] items-start leading-[18px] overflow-clip px-[20px] relative shrink-0 text-[13px] w-full whitespace-nowrap" data-node-id="179:449" data-name="Filters">
        <div className="bg-[var(--color-text-primary,#1a1832)] content-stretch flex gap-[6px] items-center overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-node-id="179:450" data-name="Chip · All">
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-inverse,white)]" data-node-id="179:451"><FlowText text="&#xA;            All&#xA;          "/></p>
          <p className="font-medium relative shrink-0 text-[color:var(--color-text-inverse,rgba(255,255,255,0.6))]" data-node-id="179:452">
            12
          </p>
        </div>
        <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-node-id="179:453" data-name="Chip · Closing soon">
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:454"><FlowText text="&#xA;            Closing soon&#xA;          "/></p>
          <p className="font-medium relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:455">
            3
          </p>
        </div>
        <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-node-id="179:456" data-name="Chip · UK">
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:457"><FlowText text="&#xA;            UK&#xA;          "/></p>
          <p className="font-medium relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:458">
            7
          </p>
        </div>
        <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-node-id="179:459" data-name="Chip · Canada">
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:460"><FlowText text="&#xA;            Canada&#xA;          "/></p>
          <p className="font-medium relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:461">
            3
          </p>
        </div>
        <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-node-id="179:462" data-name="Chip · Australia">
          <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:463"><FlowText text="&#xA;            Australia&#xA;          "/></p>
          <p className="font-medium relative shrink-0 text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:464">
            2
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pt-[24px] px-[20px] relative shrink-0 w-full" data-node-id="179:465" data-name="Closing soon">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="179:466" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="179:467" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="179:468" data-ui-type="overline"><FlowText text="&#xA;            CLOSING SOON&#xA;          "/></p>
        </div>
        <div className="h-[6px] relative shrink-0 w-[10px]" data-node-id="179:469" data-name="Gap"/>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="179:470" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="179:471" data-name="Campaign / WESTMOOR BUSINESS SCHOOL · UK">
          <div className="h-[84px] relative rounded-[10px] shrink-0 w-[68px]" data-node-id="179:472" data-name="Rectangle">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgRectangle}/>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="179:473" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[14px] min-w-full overflow-hidden relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] text-ellipsis text-left tracking-[0.6px] uppercase w-[min-content] whitespace-nowrap" data-node-id="179:474" data-ui-type="overline"><FlowText text="&#xA;              WESTMOOR BUSINESS SCHOOL · UK&#xA;            "/></p>
            <p className="[word-break:break-word] font-semibold leading-[20px] min-w-full relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left w-[min-content]" data-node-id="179:475" data-ui-type="body-strong"><FlowText text="&#xA;              January MBA — no GMAT required&#xA;            "/></p>
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="179:476" data-name="Frame">
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] text-left whitespace-nowrap" data-node-id="179:477" data-ui-type="caption"><FlowText text="&#xA;                Closes 24 Dec&#xA;              "/></p>
              <div className="relative shrink-0 size-[3px]" data-node-id="179:478" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
              </div>
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#ea6d28)] text-left whitespace-nowrap" data-node-id="179:479" data-ui-type="caption"><FlowText text="&#xA;                14 days left&#xA;              "/></p>
            </div>
            <div className="[word-break:break-word] content-stretch flex gap-[4px] items-baseline overflow-clip pt-[4px] relative shrink-0 text-left whitespace-nowrap" data-node-id="179:480" data-name="Frame">
              <p className="font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:481" data-ui-type="body-strong">
                <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                  ৳
                </span>
                <span className="leading-[21px]">25,300</span>
              </p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:482" data-ui-type="caption"><FlowText text="&#xA;                per student&#xA;              "/></p>
            </div>
          </div>
          <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]" data-node-id="179:483" data-name="Share">
            <div className="relative shrink-0 size-[16px]" data-node-id="179:484" data-name="Icon/share">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShare}/>
            </div>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="179:489" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="179:490" data-name="Campaign / KINGSBRIDGE COLLEGE · UK">
          <div className="h-[84px] relative rounded-[10px] shrink-0 w-[68px]" data-node-id="179:491" data-name="Rectangle">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgRectangle1}/>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="179:492" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[14px] min-w-full overflow-hidden relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] text-ellipsis text-left tracking-[0.6px] uppercase w-[min-content] whitespace-nowrap" data-node-id="179:493" data-ui-type="overline"><FlowText text="&#xA;              KINGSBRIDGE COLLEGE · UK&#xA;            "/></p>
            <p className="[word-break:break-word] font-semibold leading-[20px] min-w-full relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left w-[min-content]" data-node-id="179:494" data-ui-type="body-strong"><FlowText text="&#xA;              Foundation to Bachelor’s, January intake&#xA;            "/></p>
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="179:495" data-name="Frame">
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] text-left whitespace-nowrap" data-node-id="179:496" data-ui-type="caption"><FlowText text="&#xA;                Closes 28 Dec&#xA;              "/></p>
              <div className="relative shrink-0 size-[3px]" data-node-id="179:497" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
              </div>
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#ea6d28)] text-left whitespace-nowrap" data-node-id="179:498" data-ui-type="caption"><FlowText text="&#xA;                18 days left&#xA;              "/></p>
            </div>
            <div className="[word-break:break-word] content-stretch flex gap-[4px] items-baseline overflow-clip pt-[4px] relative shrink-0 text-left whitespace-nowrap" data-node-id="179:499" data-name="Frame">
              <p className="font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:500" data-ui-type="body-strong">
                <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                  ৳
                </span>
                <span className="leading-[21px]">25,300</span>
              </p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:501" data-ui-type="caption"><FlowText text="&#xA;                per student&#xA;              "/></p>
            </div>
          </div>
          <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]" data-node-id="179:502" data-name="Share">
            <div className="relative shrink-0 size-[16px]" data-node-id="179:503" data-name="Icon/share">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShare}/>
            </div>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="179:508" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="179:509" data-name="Campaign / MAPLETON UNIVERSITY · CANADA">
          <div className="h-[84px] relative rounded-[10px] shrink-0 w-[68px]" data-node-id="179:510" data-name="Rectangle">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgRectangle}/>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="179:511" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[14px] min-w-full overflow-hidden relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] text-ellipsis text-left tracking-[0.6px] uppercase w-[min-content] whitespace-nowrap" data-node-id="179:512" data-ui-type="overline"><FlowText text="&#xA;              MAPLETON UNIVERSITY · CANADA&#xA;            "/></p>
            <p className="[word-break:break-word] font-semibold leading-[20px] min-w-full relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left w-[min-content]" data-node-id="179:513" data-ui-type="body-strong"><FlowText text="&#xA;              BSc Computer Science, January 2027&#xA;            "/></p>
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="179:514" data-name="Frame">
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] text-left whitespace-nowrap" data-node-id="179:515" data-ui-type="caption"><FlowText text="&#xA;                Closes 5 Jan&#xA;              "/></p>
              <div className="relative shrink-0 size-[3px]" data-node-id="179:516" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
              </div>
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#ea6d28)] text-left whitespace-nowrap" data-node-id="179:517" data-ui-type="caption"><FlowText text="&#xA;                26 days left&#xA;              "/></p>
            </div>
            <div className="[word-break:break-word] content-stretch flex gap-[4px] items-baseline overflow-clip pt-[4px] relative shrink-0 text-left whitespace-nowrap" data-node-id="179:518" data-name="Frame">
              <p className="font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:519" data-ui-type="body-strong">
                <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                  ৳
                </span>
                <span className="leading-[21px]">25,300</span>
              </p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:520" data-ui-type="caption"><FlowText text="&#xA;                per student&#xA;              "/></p>
            </div>
          </div>
          <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]" data-node-id="179:521" data-name="Share">
            <div className="relative shrink-0 size-[16px]" data-node-id="179:522" data-name="Icon/share">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShare}/>
            </div>
          </div>
        </a>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pt-[28px] px-[20px] relative shrink-0 w-full" data-node-id="179:527" data-name="More">
        <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="179:528" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[12px] relative shrink-0 w-[3px]" data-node-id="179:529" data-name="Rectangle"/>
          <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-accent,#ea6d28)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="179:530" data-ui-type="overline"><FlowText text="&#xA;            MORE CAMPAIGNS&#xA;          "/></p>
        </div>
        <div className="h-[6px] relative shrink-0 w-[10px]" data-node-id="179:531" data-name="Gap"/>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="179:532" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="179:533" data-name="Campaign / NORTHBRIDGE UNIVERSITY · UK">
          <div className="h-[84px] relative rounded-[10px] shrink-0 w-[68px]" data-node-id="179:534" data-name="Rectangle">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgRectangle1}/>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="179:535" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[14px] min-w-full overflow-hidden relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] text-ellipsis text-left tracking-[0.6px] uppercase w-[min-content] whitespace-nowrap" data-node-id="179:536" data-ui-type="overline"><FlowText text="&#xA;              NORTHBRIDGE UNIVERSITY · UK&#xA;            "/></p>
            <p className="[word-break:break-word] font-semibold leading-[20px] min-w-full relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left w-[min-content]" data-node-id="179:537" data-ui-type="body-strong"><FlowText text="&#xA;              50% tuition scholarship for Masters 2027&#xA;            "/></p>
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="179:538" data-name="Frame">
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] text-left whitespace-nowrap" data-node-id="179:539" data-ui-type="caption"><FlowText text="&#xA;                Closes 15 Jan&#xA;              "/></p>
              <div className="relative shrink-0 size-[3px]" data-node-id="179:540" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
              </div>
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] text-left whitespace-nowrap" data-node-id="179:541" data-ui-type="caption"><FlowText text="&#xA;                36 days left&#xA;              "/></p>
            </div>
            <div className="[word-break:break-word] content-stretch flex gap-[4px] items-baseline overflow-clip pt-[4px] relative shrink-0 text-left whitespace-nowrap" data-node-id="179:542" data-name="Frame">
              <p className="font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:543" data-ui-type="body-strong">
                <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                  ৳
                </span>
                <span className="leading-[21px]">25,300</span>
              </p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:544" data-ui-type="caption"><FlowText text="&#xA;                per student&#xA;              "/></p>
            </div>
          </div>
          <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]" data-node-id="179:545" data-name="Share">
            <div className="relative shrink-0 size-[16px]" data-node-id="179:546" data-name="Icon/share">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShare}/>
            </div>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="179:551" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="179:552" data-name="Campaign / RIVERSIDE TECH · CANADA">
          <div className="h-[84px] relative rounded-[10px] shrink-0 w-[68px]" data-node-id="179:553" data-name="Rectangle">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgRectangle}/>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="179:554" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[14px] min-w-full overflow-hidden relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] text-ellipsis text-left tracking-[0.6px] uppercase w-[min-content] whitespace-nowrap" data-node-id="179:555" data-ui-type="overline"><FlowText text="&#xA;              RIVERSIDE TECH · CANADA&#xA;            "/></p>
            <p className="[word-break:break-word] font-semibold leading-[20px] min-w-full relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left w-[min-content]" data-node-id="179:556" data-ui-type="body-strong"><FlowText text="&#xA;              Engineering 2027 with paid co-op&#xA;            "/></p>
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="179:557" data-name="Frame">
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] text-left whitespace-nowrap" data-node-id="179:558" data-ui-type="caption"><FlowText text="&#xA;                Closes 31 Jan&#xA;              "/></p>
              <div className="relative shrink-0 size-[3px]" data-node-id="179:559" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
              </div>
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] text-left whitespace-nowrap" data-node-id="179:560" data-ui-type="caption"><FlowText text="&#xA;                52 days left&#xA;              "/></p>
            </div>
            <div className="[word-break:break-word] content-stretch flex gap-[4px] items-baseline overflow-clip pt-[4px] relative shrink-0 text-left whitespace-nowrap" data-node-id="179:561" data-name="Frame">
              <p className="font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:562" data-ui-type="body-strong">
                <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                  ৳
                </span>
                <span className="leading-[21px]">25,300</span>
              </p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:563" data-ui-type="caption"><FlowText text="&#xA;                per student&#xA;              "/></p>
            </div>
          </div>
          <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]" data-node-id="179:564" data-name="Share">
            <div className="relative shrink-0 size-[16px]" data-node-id="179:565" data-name="Icon/share">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShare}/>
            </div>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="179:570" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="179:571" data-name="Campaign / HARBOURVIEW COLLEGE · AUSTRALIA">
          <div className="h-[84px] relative rounded-[10px] shrink-0 w-[68px]" data-node-id="179:572" data-name="Rectangle">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgRectangle1}/>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="179:573" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[14px] min-w-full overflow-hidden relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] text-ellipsis text-left tracking-[0.6px] uppercase w-[min-content] whitespace-nowrap" data-node-id="179:574" data-ui-type="overline"><FlowText text="&#xA;              HARBOURVIEW COLLEGE · AUSTRALIA&#xA;            "/></p>
            <p className="[word-break:break-word] font-semibold leading-[20px] min-w-full relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left w-[min-content]" data-node-id="179:575" data-ui-type="body-strong"><FlowText text="&#xA;              Nursing degree with paid placement&#xA;            "/></p>
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="179:576" data-name="Frame">
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] text-left whitespace-nowrap" data-node-id="179:577" data-ui-type="caption"><FlowText text="&#xA;                Closes 28 Feb&#xA;              "/></p>
              <div className="relative shrink-0 size-[3px]" data-node-id="179:578" data-name="Ellipse">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
              </div>
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] text-left whitespace-nowrap" data-node-id="179:579" data-ui-type="caption"><FlowText text="&#xA;                80 days left&#xA;              "/></p>
            </div>
            <div className="[word-break:break-word] content-stretch flex gap-[4px] items-baseline overflow-clip pt-[4px] relative shrink-0 text-left whitespace-nowrap" data-node-id="179:580" data-name="Frame">
              <p className="font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:581" data-ui-type="body-strong">
                <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                  ৳
                </span>
                <span className="leading-[21px]">25,300</span>
              </p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:582" data-ui-type="caption"><FlowText text="&#xA;                per student&#xA;              "/></p>
            </div>
          </div>
          <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]" data-node-id="179:583" data-name="Share">
            <div className="relative shrink-0 size-[16px]" data-node-id="179:584" data-name="Icon/share">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShare}/>
            </div>
          </div>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="179:589" data-name="Hairline"/>
      </div>
      <div className="absolute bottom-0 h-[90px] left-0 right-0" data-node-id="200:7611" data-name="Tab Bar">
        <div className="absolute backdrop-blur-[12px] bg-[var(--surface\/glass,rgba(255,255,255,0.82))] border border-[rgba(255,255,255,0.55)] border-solid content-stretch drop-shadow-[0px_10px_15px_rgba(13,15,38,0.14)] flex items-start left-[20px] p-[6px] rounded-[34px] top-[4px]" data-node-id="I200:7611;194:8080" data-name="Glass Pill">
          <div className="bg-[#dbdded] content-stretch flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7611;194:8081" data-name="Tab/Home">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7611;198:593" data-name="Icon/home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconHome}/>
            </div>
            <p className="[word-break:break-word] font-bold leading-[12px] relative shrink-0 text-[#283270] text-[11px] tracking-[0.1px] whitespace-nowrap" data-node-id="I200:7611;194:8083" data-ui-type="caption"><FlowText text="&#xA;              Home&#xA;            "/></p>
          </div>
          <a className="content-stretch cursor-pointer flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7611;194:8084" data-name="Tab/Referrals">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7611;198:595" data-name="Icon/referrals">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconReferrals}/>
            </div>
            <p className="[word-break:break-word] font-medium leading-[12px] relative shrink-0 text-[#4a4d66] text-[11px] text-left whitespace-nowrap" data-node-id="I200:7611;194:8086" data-ui-type="caption"><FlowText text="&#xA;              Referrals&#xA;            "/></p>
          </a>
          <div className="content-stretch flex flex-col gap-[8px] h-[56px] items-center justify-center relative shrink-0 w-[69.6px]" data-node-id="I200:7611;215:10126" data-name="Tab/Refer">
            <div className="-translate-x-1/2 absolute border-4 border-solid border-white content-stretch flex items-center justify-center left-1/2 overflow-clip rounded-[30px] shadow-[0px_8px_18px_0px_rgba(235,110,41,0.4)] size-[60px] top-[-34px]" data-node-id="I200:7611;215:10127" style={{ backgroundImage: "linear-gradient(135deg, rgb(250, 148, 77) 0%, rgb(227, 92, 26) 71.429%)" }} data-name="Refer button">
              <div className="relative shrink-0 size-[28px]" data-node-id="I200:7611;215:10128" data-name="Icon/plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPlus}/>
              </div>
            </div>
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7611;215:10129" data-name="Icon slot"/>
            <p className="[word-break:break-word] font-bold leading-[12px] relative shrink-0 text-[#ea6d28] text-[11px] whitespace-nowrap" data-node-id="I200:7611;215:10130" data-ui-type="caption"><FlowText text="&#xA;              Refer&#xA;            "/></p>
          </div>
          <a className="content-stretch cursor-pointer flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7611;194:8087" data-name="Tab/Wallet">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7611;198:600" data-name="Icon/wallet">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet}/>
            </div>
            <p className="[word-break:break-word] font-medium leading-[12px] relative shrink-0 text-[#4a4d66] text-[11px] text-left whitespace-nowrap" data-node-id="I200:7611;194:8089" data-ui-type="caption"><FlowText text="&#xA;              Wallet&#xA;            "/></p>
          </a>
          <a className="content-stretch cursor-pointer flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7611;194:8090" data-name="Tab/Profile">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7611;198:604" data-name="Icon/profile">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconProfile}/>
            </div>
            <p className="[word-break:break-word] font-medium leading-[12px] relative shrink-0 text-[#4a4d66] text-[11px] text-left whitespace-nowrap" data-node-id="I200:7611;194:8092" data-ui-type="caption"><FlowText text="&#xA;              Profile&#xA;            "/></p>
          </a>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="179:652" data-name="Home Indicator"/>
    </div>);
}
