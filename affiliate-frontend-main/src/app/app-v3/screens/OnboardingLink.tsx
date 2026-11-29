import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgMark = "/app/v3/assets/91362f19-32d0-4ba2-908a-66aadc0604e9.svg";
const imgWiFi = "/app/v3/assets/4a5171f4-e35b-4974-8041-b1a5bc49d60c.svg";
const imgGlow = "/app/v3/assets/1e045e42-15ad-4df7-a2f7-b9ae7452260d.svg";
const imgRing = "/app/v3/assets/3e019ccb-24fa-4f29-a782-4d92510bd97c.svg";
const imgArc = "/app/v3/assets/54ec746b-085f-4bde-b3b9-dcd68b1aa3d4.svg";
const imgEllipse = "/app/v3/assets/331167ed-5122-4202-8972-28e78c5bd513.svg";
const imgMark1 = "/app/v3/assets/9726d4a2-7db8-4b47-b260-dee3bca65b8b.svg";
const imgIconAward = "/app/v3/assets/3968d951-f450-459c-985b-21ac070f2ff1.svg";
const imgIconLink = "/app/v3/assets/7cd8bec2-e87f-4981-9a94-6909479ae36d.svg";
const imgIconQr = "/app/v3/assets/5e48ba2c-f778-487b-a5e5-8562fa077888.svg";
const imgEllipse1 = "/app/v3/assets/f1c347b3-ec37-4374-9bb0-f023a6dd62a7.svg";
const imgIcon = "/app/v3/assets/d86dfff2-0278-45fc-bd9f-b27620063948.svg";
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
export default function OnboardingYourLink() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] relative size-full" data-node-id="177:42" data-name="Onboarding · Your link">
      <div className="absolute bg-gradient-to-b from-[#2a3374] h-[500px] left-0 overflow-clip rounded-bl-[40px] rounded-br-[40px] to-[#1d2357] top-0 w-[390px]" data-node-id="177:43" data-name="Scene">
        <div className="absolute left-[25px] size-[340px] top-[140px]" data-node-id="177:44" data-name="Glow">
          <div className="absolute inset-[-32.35%]">
            <img alt="" className="block max-w-none size-full" src={imgGlow}/>
          </div>
        </div>
        <div className="absolute left-[30px] size-[330px] top-[145px]" data-node-id="177:45" data-name="Ring">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRing}/>
        </div>
        <div className="absolute left-[30px] size-[330px] top-[145px]" data-node-id="177:46" data-name="Arc">
          <div className="absolute inset-[0_6.66%_74.55%_49.7%]">
            <img alt="" className="block max-w-none size-full" src={imgArc}/>
          </div>
        </div>
        <div className="absolute flex h-[186.092px] items-center justify-center left-[80px] top-[137.03px] w-[273.311px]" data-node-id="177:47">
          <div className="-rotate-6 flex-none">
            <div className="backdrop-blur-[12px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.28)] border-solid content-stretch flex flex-col gap-[12px] h-[160px] items-start overflow-clip pb-[16px] pt-[14px] px-[16px] relative rounded-[24px] shadow-[0px_12px_30px_0px_rgba(8,10,38,0.25)] w-[258px]" data-name="Reward card (behind)">
              <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="177:48" data-name="Frame">
                <div className="bg-[rgba(255,255,255,0.2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[16px] shrink-0 size-[32px]" data-node-id="177:49" data-name="Frame">
                  <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="177:50"><FlowText text="&#xA;                    RI&#xA;                  "/></p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="177:51" data-name="Frame">
                  <p className="font-bold leading-[18px] relative shrink-0 text-[13px] text-white" data-node-id="177:52"><FlowText text="&#xA;                    Rafiul Islam&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.65)]" data-node-id="177:53"><FlowText text="&#xA;                    MSc Data Science&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col gap-[2px] items-end overflow-clip relative shrink-0" data-node-id="177:54" data-name="Frame">
                  <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="177:55">
                    <span className="leading-[21px]">+</span>
                    <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      ৳
                    </span>
                    <span className="leading-[21px]">300</span>
                  </p>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="177:56" data-name="Frame">
                    <div className="relative shrink-0 size-[6px]" data-node-id="177:57" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
                    </div>
                    <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[#59d98c] text-[12px] whitespace-nowrap" data-node-id="177:58"><FlowText text="&#xA;                      Potential&#xA;                    "/></p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[4px] items-start overflow-clip relative shrink-0 w-full" data-node-id="177:59" data-name="Progress">
                <div className="bg-[#59d98c] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="177:60" data-name="Rectangle"/>
                <div className="bg-[#59d98c] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="177:61" data-name="Rectangle"/>
                <div className="bg-[#ea6d28] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="177:62" data-name="Rectangle"/>
                <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="177:63" data-name="Rectangle"/>
                <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[4px] min-w-px relative rounded-[2px]" data-node-id="177:64" data-name="Rectangle"/>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[192.515px] items-center justify-center left-[38.68px] top-[240px] w-[290.929px]" data-node-id="177:65">
          <div className="flex-none rotate-3">
            <div className="border border-[rgba(255,255,255,0.35)] border-solid content-stretch flex flex-col h-[178px] items-start overflow-clip px-[20px] py-[18px] relative rounded-[26px] shadow-[0px_0px_60px_0px_rgba(235,110,41,0.35),0px_26px_50px_0px_rgba(13,8,38,0.45)] w-[282px]" style={{ backgroundImage: "linear-gradient(139.91578165052596deg, rgb(250, 140, 69) 0%, rgb(235, 110, 41) 39.286%, rgb(199, 79, 26) 71.429%)" }} data-name="Ambassador Pass">
              <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="177:66" data-name="Frame">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="177:67" data-name="Logo">
                  <div className="relative shrink-0 size-[26px]" data-node-id="I177:67;56:182" data-name="Mark">
                    <div className="absolute inset-[-8.33%_-12.5%_-16.67%_-12.5%]">
                      <img alt="" className="block max-w-none size-full" src={imgMark1}/>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[14px] min-w-px opacity-90 relative text-[11px] text-white tracking-[0.6px] uppercase" data-node-id="177:68"><FlowText text="&#xA;                  AMBASSADOR PASS&#xA;                "/></p>
                <div className="bg-[rgba(255,255,255,0.22)] content-stretch flex gap-[4px] items-center overflow-clip pl-[8px] pr-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="177:69" data-name="Frame">
                  <div className="relative shrink-0 size-[12px]" data-node-id="177:70" data-name="Icon/award">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconAward}/>
                  </div>
                  <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="177:71"><FlowText text="&#xA;                    Bronze&#xA;                  "/></p>
                </div>
              </div>
              <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="177:72" data-name="Frame"/>
              <p className="[word-break:break-word] font-semibold leading-[26px] relative shrink-0 text-[20px] text-white tracking-[-0.2px] whitespace-nowrap" data-node-id="177:73"><FlowText text="&#xA;                Nusrat Jahan&#xA;              "/></p>
              <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[#ffebdb] text-[12px] whitespace-nowrap" data-node-id="177:74"><FlowText text="&#xA;                University of Dhaka · BBA&#xA;              "/></p>
              <div className="h-[12px] relative shrink-0 w-[10px]" data-node-id="177:75" data-name="Frame"/>
              <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="177:76" data-name="Frame">
                <div className="bg-[rgba(26,31,77,0.28)] content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip pl-[10px] pr-[12px] py-[8px] relative rounded-[12px]" data-node-id="177:77" data-name="Frame">
                  <div className="relative shrink-0 size-[14px]" data-node-id="177:78" data-name="Icon/link">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLink}/>
                  </div>
                  <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="177:79"><FlowText text="&#xA;                    va.link/nusrat24&#xA;                  "/></p>
                </div>
                <div className="bg-white content-stretch flex items-start overflow-clip p-[7px] relative rounded-[10px] shrink-0" data-node-id="177:80" data-name="Frame">
                  <div className="relative shrink-0 size-[18px]" data-node-id="177:81" data-name="Icon/qr">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconQr}/>
                  </div>
                </div>
              </div>
              <div className="absolute bg-gradient-to-r from-[rgba(255,255,255,0.28)] h-[178px] left-[-1px] rounded-[26px] to-[rgba(255,255,255,0)] top-[-1px] via-[45%] via-[rgba(255,255,255,0)] w-[282px]" data-node-id="177:82" data-name="Sheen"/>
            </div>
          </div>
        </div>
        <div className="absolute bg-[var(--color-bg-surface,white)] content-stretch flex gap-[6px] items-center left-[124.5px] overflow-clip pl-[12px] pr-[14px] py-[8px] rounded-[999px] shadow-[0px_10px_24px_0px_rgba(8,10,38,0.25)] top-[450px]" data-node-id="177:83" data-name="Chip · tap to share">
          <div className="relative shrink-0 size-[8px]" data-node-id="177:84" data-name="Ellipse">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1}/>
          </div>
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="177:85"><FlowText text="&#xA;            Your link is ready&#xA;          "/></p>
        </div>
      </div>
      <StatusBar className="absolute content-stretch flex h-[54px] items-center left-0 pt-[2px] px-[16px] right-0 top-0"/>
      <div className="absolute content-stretch flex gap-[10px] h-[40px] items-center left-[24px] overflow-clip top-[62px] w-[342px]" data-node-id="177:87" data-name="Top">
        <Logo className="content-stretch flex gap-[14px] items-center relative shrink-0"/>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="191:6997" data-name="Push right"/>
        <LanguageSwitch className="bg-[var(--color-bg-subtle,#f3f0ec)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[2px] items-center p-[3px] relative rounded-[999px] shrink-0"/>
      </div>
      <div className="absolute content-stretch flex flex-col h-[344px] items-start left-0 overflow-clip pb-[36px] pt-[26px] px-[24px] top-[500px] w-[390px]" data-node-id="177:90" data-name="Content">
        <div className="content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="177:91" data-name="Pager">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] h-[6px] relative rounded-[3px] shrink-0 w-[24px]" data-node-id="177:92" data-name="Dot 1"/>
          <div className="bg-[var(--color-border-strong,#c9c6d4)] h-[6px] relative rounded-[3px] shrink-0 w-[8px]" data-node-id="177:93" data-name="Dot 2"/>
        </div>
        <div className="h-[16px] relative shrink-0 w-[10px]" data-node-id="177:94" data-name="Frame"/>
        <div className="[word-break:break-word] font-extrabold leading-[0] min-w-full relative shrink-0 text-[31px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.775px] w-[min-content]" data-node-id="177:95">
          <p className="leading-[38px] mb-0"><FlowText text="Your link opens"/></p>
          <p className="leading-[38px] text-[color:var(--color-text-accent,#c4531a)]"><FlowText text="doors abroad."/></p>
        </div>
        <div className="h-[8px] relative shrink-0 w-[10px]" data-node-id="177:96" data-name="Frame"/>
        <p className="[word-break:break-word] font-normal leading-[21px] min-w-full relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="177:97"><FlowText text="&#xA;          Share it with friends planning to study abroad — and earn as they move ahead.&#xA;        "/></p>
        <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="177:98" data-name="Spacer"/>
        <div className="content-stretch cursor-pointer flex flex-col gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="177:99" data-name="Actions">
          <a className="bg-[var(--color-bg-brand,#283270)] content-stretch flex gap-[8px] h-[48px] items-center justify-center px-[20px] relative rounded-[14px] shrink-0 w-full" data-node-id="177:100" data-name="Button · Next">
            <div className="relative shrink-0 size-[20px]" data-node-id="I177:100;8:17" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon}/>
            </div>
            <p className="[word-break:break-word] font-semibold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I177:100;8:20"><FlowText text="&#xA;              Next&#xA;            "/></p>
          </a>
          <a className="content-stretch flex gap-[8px] h-[48px] items-center justify-center px-[20px] relative rounded-[14px] shrink-0 w-full" data-node-id="177:101" data-name="Button · I already have an account">
            <p className="[word-break:break-word] font-semibold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-brand,#323d86)] text-left whitespace-nowrap" data-node-id="I177:101;8:50"><FlowText text="&#xA;              I already have an account&#xA;            "/></p>
          </a>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="177:102" data-name="Home Indicator"/>
    </div>);
}
