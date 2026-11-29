import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgMark = "/app/v3/assets/78ff3d0a-b963-417f-a7cb-9976c87553d8.svg";
const imgWiFi = "/app/v3/assets/6da7e380-f66f-488a-8960-6a7641b67abe.svg";
const imgGlow = "/app/v3/assets/ba248c9c-2c8c-484a-a474-d9da97e788c7.svg";
const imgRing = "/app/v3/assets/7bbc2214-ac9b-45f1-a13d-226fba870338.svg";
const imgArc = "/app/v3/assets/42b117fa-4964-4ee9-9d94-ff12e94802d5.svg";
const imgIconCheck = "/app/v3/assets/038df2f5-0199-45c6-81f7-8f8f64271f7e.svg";
const imgIconGraduationCap = "/app/v3/assets/dba5ec4b-9757-4893-a1b7-1405347386a0.svg";
const imgIconWallet = "/app/v3/assets/4d849638-e326-40e0-af37-73e326bbb625.svg";
const imgIcon = "/app/v3/assets/548b54b1-4be2-4c28-a3af-27cc448449ec.svg";
type LanguageSwitchProps = {
    className?: string;
    active?: "EN";
};
function LanguageSwitch({ className, active = "EN" }: LanguageSwitchProps) {
    return (<div className={className || "bg-[var(--color-bg-subtle,#f3f0ec)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[2px] items-center p-[3px] relative rounded-[999px]"} data-node-id="8:107">
      <div className="content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="8:108" data-name="Seg BN">
        <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="8:109" style={{ fontVariationSettings: '"wdth" 100' }}>
          বাং
        </p>
      </div>
      <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-center justify-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="8:110" data-name="Seg EN">
        <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[12px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap" data-node-id="8:111"><FlowText text="&#xA;          EN&#xA;        "/></p>
      </div>
    </div>);
}
type LogoProps = {
    className?: string;
    type?: "On dark";
};
function Logo({ className, type = "On dark" }: LogoProps) {
    return (<div className={className || "content-stretch flex gap-[14px] items-center relative"} data-node-id="56:186">
      <div className="relative shrink-0 size-[48px]" data-node-id="56:194" data-name="Mark">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMark}/>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="56:198" data-name="Wordmark">
        <p className="font-bold leading-[26px] relative shrink-0 text-[22px] text-[color:var(--color-text-inverse,white)] tracking-[-0.3px]" data-node-id="56:199"><FlowText text="&#xA;          Varsity&#xA;        "/></p>
        <p className="font-medium leading-[14px] relative shrink-0 text-[#a0a3be] text-[11px] tracking-[2.4px]" data-node-id="56:200"><FlowText text="&#xA;          AMBASSADORS&#xA;        "/></p>
      </div>
    </div>);
}
type StatusBarProps = {
    className?: string;
    theme?: "Dark";
};
function StatusBar({ className, theme = "Dark" }: StatusBarProps) {
    return (<div className={className || "content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative w-[402px]"} data-node-id="109:595">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px overflow-clip relative" data-node-id="109:596" data-name="Left">
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-white tracking-[-0.17px] whitespace-nowrap" data-node-id="109:597">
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
export default function OnboardingEveryStepPays() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] relative size-full" data-node-id="177:152" data-name="Onboarding · Every step pays">
      <div className="absolute bg-gradient-to-b from-[#2a3374] h-[500px] left-0 overflow-clip rounded-bl-[40px] rounded-br-[40px] to-[#1d2357] top-0 w-[390px]" data-node-id="177:153" data-name="Scene">
        <div className="absolute left-[25px] size-[340px] top-[130px]" data-node-id="177:154" data-name="Glow">
          <div className="absolute inset-[-32.35%]">
            <img alt="" className="block max-w-none size-full" src={imgGlow}/>
          </div>
        </div>
        <div className="absolute left-[30px] size-[330px] top-[135px]" data-node-id="177:155" data-name="Ring">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRing}/>
        </div>
        <div className="absolute left-[30px] size-[330px] top-[135px]" data-node-id="177:156" data-name="Arc">
          <div className="absolute inset-[0_6.66%_74.55%_49.7%]">
            <img alt="" className="block max-w-none size-full" src={imgArc}/>
          </div>
        </div>
        <div className="absolute bg-[rgba(255,255,255,0.9)] content-stretch flex gap-[12px] items-center left-[46.5px] opacity-60 overflow-clip pl-[14px] pr-[16px] py-[12px] rounded-[20px] shadow-[0px_10px_24px_0px_rgba(8,10,38,0.18)] top-[166.5px] w-[297px]" data-node-id="177:157" data-name="Notif · Referral qualified">
          <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex items-start overflow-clip p-[9px] relative rounded-[12px] shrink-0" data-node-id="177:158" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="177:159" data-name="Icon/check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="177:160" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="177:161"><FlowText text="&#xA;              Lead verified&#xA;            "/></p>
            <p className="font-normal leading-[0] relative shrink-0 text-[12px] text-[color:var(--color-text-success,#15803d)]" data-node-id="177:162">
              <span className="leading-[17px]">+</span>
              <span className="leading-[17px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                ৳
              </span>
              <span className="leading-[17px]"><FlowText text="300 available"/></span>
            </p>
          </div>
        </div>
        <div className="absolute bg-[rgba(255,255,255,0.9)] content-stretch flex gap-[12px] items-center left-[38px] opacity-82 overflow-clip pl-[14px] pr-[16px] py-[12px] rounded-[20px] shadow-[0px_10px_24px_0px_rgba(8,10,38,0.18)] top-[241.5px] w-[314px]" data-node-id="177:163" data-name="Notif · Offer received">
          <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex items-start overflow-clip p-[9px] relative rounded-[12px] shrink-0" data-node-id="177:164" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="177:165" data-name="Icon/graduation-cap">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconGraduationCap}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="177:166" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="177:167"><FlowText text="&#xA;              Offer received&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="177:168"><FlowText text="&#xA;              Northbridge University&#xA;            "/></p>
          </div>
        </div>
        <div className="absolute bg-white content-stretch flex gap-[12px] items-center left-[30px] overflow-clip pl-[14px] pr-[16px] py-[12px] rounded-[20px] shadow-[0px_20px_40px_0px_rgba(8,10,38,0.35)] top-[316.5px] w-[330px]" data-node-id="177:169" data-name="Notif · ৳1,500 sent to bKash">
          <div className="bg-[var(--color-bg-bkash,#e2136e)] content-stretch flex items-start overflow-clip p-[9px] relative rounded-[12px] shrink-0" data-node-id="177:170" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="177:171" data-name="Icon/wallet">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="177:172" data-name="Frame">
            <p className="font-semibold leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="177:173">
              <span className="font-bold leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                ৳
              </span>
              <span className="leading-[21px] text-[14px]"><FlowText text="1,500 sent to bKash"/></span>
            </p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="177:174"><FlowText text="&#xA;              Paid · TrxID 9KX4A2B7QH&#xA;            "/></p>
          </div>
          <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#c4531a)] whitespace-nowrap" data-node-id="177:175"><FlowText text="&#xA;            now&#xA;          "/></p>
        </div>
        <div className="absolute bg-[var(--color-bg-accent,#ea6d28)] content-stretch flex items-center left-[114.5px] overflow-clip pl-[14px] pr-[16px] py-[8px] rounded-[999px] shadow-[0px_10px_24px_0px_rgba(153,64,13,0.3)] top-[401.5px]" data-node-id="177:176" data-name="Total">
          <p className="[word-break:break-word] font-medium leading-[0] relative shrink-0 text-[13px] text-white whitespace-pre" data-node-id="177:177">
            <span className="leading-[18px]"><FlowText text="Earned so far  "/></span>
            <span className="font-normal leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              ৳
            </span>
            <span className="leading-[18px]">3,600</span>
          </p>
        </div>
      </div>
      <StatusBar className="absolute content-stretch flex h-[54px] items-center left-0 pt-[2px] px-[16px] right-0 top-0"/>
      <div className="absolute content-stretch flex gap-[10px] h-[40px] items-center left-[24px] overflow-clip top-[62px] w-[342px]" data-node-id="177:179" data-name="Top">
        <Logo className="content-stretch flex gap-[14px] items-center relative shrink-0"/>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="191:6998" data-name="Push right"/>
        <LanguageSwitch className="bg-[var(--color-bg-subtle,#f3f0ec)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[2px] items-center p-[3px] relative rounded-[999px] shrink-0"/>
      </div>
      <div className="absolute content-stretch flex flex-col h-[344px] items-start left-0 overflow-clip pb-[36px] pt-[26px] px-[24px] top-[500px] w-[390px]" data-node-id="177:182" data-name="Content">
        <div className="content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="177:183" data-name="Pager">
          <div className="bg-[var(--color-border-strong,#c9c6d4)] h-[6px] relative rounded-[3px] shrink-0 w-[8px]" data-node-id="177:184" data-name="Dot 1"/>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[6px] relative rounded-[3px] shrink-0 w-[24px]" data-node-id="177:185" data-name="Dot 2"/>
        </div>
        <div className="h-[16px] relative shrink-0 w-[10px]" data-node-id="177:186" data-name="Frame"/>
        <div className="[word-break:break-word] font-extrabold leading-[0] min-w-full relative shrink-0 text-[31px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.775px] w-[min-content]" data-node-id="177:187">
          <p className="leading-[38px] mb-0"><FlowText text="Every step"/></p>
          <p className="leading-[38px] text-[color:var(--color-text-accent,#c4531a)]"><FlowText text="pays you back."/></p>
        </div>
        <div className="h-[8px] relative shrink-0 w-[10px]" data-node-id="177:188" data-name="Frame"/>
        <p className="[word-break:break-word] font-normal leading-[0] min-w-full relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="177:189">
          <span className="leading-[21px]"><FlowText text="Earn "/></span>
          <span className="leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            ৳
          </span>
          <span className="leading-[21px]"><FlowText text="300 for every verified lead and "/></span>
          <span className="leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            ৳
          </span>
          <span className="leading-[21px]"><FlowText text="25,000 when a friend enrols."/></span>
        </p>
        <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="177:190" data-name="Spacer"/>
        <div className="content-stretch cursor-pointer flex flex-col gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="177:191" data-name="Actions">
          <a className="bg-[var(--color-bg-brand,#283270)] content-stretch flex gap-[8px] h-[48px] items-center justify-center px-[20px] relative rounded-[14px] shrink-0 w-full" data-node-id="177:192" data-name="Button · Get started — it’s free">
            <div className="relative shrink-0 size-[20px]" data-node-id="I177:192;8:17" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon}/>
            </div>
            <p className="[word-break:break-word] font-semibold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I177:192;8:20"><FlowText text="&#xA;              Get started — it’s free&#xA;            "/></p>
          </a>
          <a className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-strong,#c9c6d4)] border-solid content-stretch flex gap-[8px] h-[48px] items-center justify-center px-[20px] relative rounded-[14px] shrink-0 w-full" data-node-id="177:193" data-name="Button · I already have an account">
            <p className="[word-break:break-word] font-semibold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left whitespace-nowrap" data-node-id="I177:193;8:30"><FlowText text="&#xA;              I already have an account&#xA;            "/></p>
          </a>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="177:194" data-name="Home Indicator"/>
    </div>);
}
