"use client";
import { FlowText } from "../flow-runtime";
import { useEffect, useState } from "react";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgWiFi = "/app/v3/assets/4e0813b6-ea87-456e-9b4f-6d1cf7b359a2.svg";
const imgGlow = "/app/v3/assets/f74837d0-4254-4e5f-a80e-76a4521f02cc.svg";
const imgRing1 = "/app/v3/assets/14976650-49bf-4186-9359-46421a843d73.svg";
const imgMark = "/app/v3/assets/c632aabf-4f4e-48bb-9bdd-0d9f001fa221.svg";
const imgArcDot = "/app/v3/assets/92b99762-0284-464f-9816-f5843240c9f0.svg";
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
export default function Splash() {
    const [progress, setProgress] = useState(0);
    useEffect(() => {
        let frame = 0;
        let completeTimer: ReturnType<typeof setTimeout>;
        const finish = () => { completeTimer = setTimeout(() => window.dispatchEvent(new Event("app-v3:splash-complete")), 180); };
        const started = performance.now();
        const tick = (now: number) => {
            const value = Math.min(100, (now - started) / 20);
            setProgress(Math.round(value));
            if (value < 100)
                frame = requestAnimationFrame(tick);
            else
                finish();
        };
        frame = requestAnimationFrame(tick);
        return () => { cancelAnimationFrame(frame); clearTimeout(completeTimer); };
    }, []);
    return (<div className="bg-gradient-to-b content-stretch flex flex-col from-[#2a3374] items-start relative size-full to-[#1b204f]" data-node-id="177:4" data-name="Splash">
      <div className="absolute inset-0 overflow-clip" data-node-id="177:5" data-name="Art">
        <div className="absolute left-[35px] size-[320px] top-[220px]" data-node-id="177:6" data-name="Glow">
          <div className="absolute inset-[-34.38%]">
            <img alt="" className="block max-w-none size-full" src={imgGlow}/>
          </div>
        </div>
        <div className="absolute left-[85px] size-[220px] top-[270px]" data-node-id="177:7" data-name="Ring 1">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRing1}/>
        </div>
        <svg className="absolute left-[85px] size-[220px] top-[270px]" viewBox="0 0 220 220" fill="none" aria-label="Loading app" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} data-name="Splash progress">
          <circle cx="110" cy="110" r="109" stroke="#ea6d28" strokeWidth="2" strokeLinecap="round" pathLength="100" data-name="Progress stroke"/>
        </svg>
        <div className="absolute content-stretch flex flex-col items-center left-[151px] overflow-clip top-[336px]" data-node-id="177:9" data-name="Lockup">
          <div className="content-stretch drop-shadow-[0px_18px_18px_rgba(8,10,38,0.28)] flex items-center relative shrink-0" data-node-id="177:10" data-name="Logo mark">
            <div className="relative shrink-0 size-[88px]" data-node-id="I177:10;56:182" data-name="Mark">
              <div className="absolute inset-[-8.33%_-12.5%_-16.67%_-12.5%]">
                <img alt="" className="block max-w-none size-full" src={imgMark}/>
              </div>
            </div>
          </div>
        </div>
        <span className="absolute left-[165px] top-[443px] w-[60px] text-center text-[11px] font-semibold text-white/70 tabular-nums" aria-hidden="true">{progress}%</span>
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-center left-[133px] overflow-clip top-[534px] whitespace-nowrap" data-node-id="177:11" data-name="Wordmark">
          <p className="font-extrabold leading-[40px] relative shrink-0 text-[34px] text-white tracking-[-0.68px]" data-node-id="177:12"><FlowText text="&#xA;            Varsity&#xA;          "/></p>
          <p className="font-semibold leading-[14px] relative shrink-0 text-[11px] text-[rgba(255,255,255,0.6)] tracking-[3.74px] uppercase" data-node-id="177:13"><FlowText text="&#xA;            AMBASSADORS&#xA;          "/></p>
        </div>
        <div className="absolute content-stretch flex gap-[8px] items-center left-[172px] overflow-clip top-[754px]" data-node-id="177:14" data-name="Loader">
          <div className="bg-[#ea6d28] h-[6px] relative rounded-[3px] shrink-0 w-[18px]" data-node-id="177:15" data-name="Rectangle"/>
          <div className="bg-[rgba(255,255,255,0.4)] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="177:16" data-name="Rectangle"/>
          <div className="bg-[rgba(255,255,255,0.2)] relative rounded-[3px] shrink-0 size-[6px]" data-node-id="177:17" data-name="Rectangle"/>
        </div>
        <div className="absolute left-[191px] size-[8px] top-[266px]" data-node-id="177:18" data-name="Arc dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArcDot}/>
        </div>
      </div>
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="177:20" data-name="Home Indicator"/>
    </div>);
}
