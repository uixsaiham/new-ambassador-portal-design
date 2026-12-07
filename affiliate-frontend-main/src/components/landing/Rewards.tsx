"use client";
import { useRef } from "react";
import { useRewardMotion } from "./useRewardMotion";
import motion from "./reward-motion.module.css";

// Layout and local assets adapted from the supplied Figma design.
const imgEllipse = "/landing/59a74c78-7212-4031-a360-ca98fe64d267.svg";
const imgIconCheck = "/landing/8139c01b-1a05-4579-a59b-76e0d1a53f7a.svg";
const imgIconCheck1 = "/landing/e8391ec3-60e0-4b10-bd4e-5329d206f7c6.svg";
const imgIconSparkle = "/landing/adfdf0b4-ffed-440b-9a7e-819bd56f327d.svg";

export default function Rewards() {
  const ref = useRef<HTMLDivElement>(null);
  useRewardMotion(ref);
  return (
    <div ref={ref} className={`${motion.motion} bg-white content-stretch flex flex-col gap-[56px] items-center px-[80px] py-[112px] relative size-full`} data-node-id="295:819" data-name="Rewards">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-center relative shrink-0" data-node-id="295:820" data-name="Heading">
        <h2 className=" font-extrabold leading-[52px] relative shrink-0 text-[#292c43] text-[44px] text-center tracking-[-1.1px] w-[760px]" data-node-id="295:822">
          Clear, fixed rewards. Paid in Taka.
        </h2>
        <p className=" font-medium leading-[26px] relative shrink-0 text-[#5e5a6b] text-[17px] text-center w-[620px]" data-node-id="295:823">
          You earn twice for the same friend: once when we verify them, and again when they enrol.
        </p>
      </div>
      <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="295:824" data-name="Frame">
        <div className="bg-[#faf8f6] border border-[#e8e5e0] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[14px] items-start min-w-px p-[40px] relative rounded-[12px]" data-node-id="295:825" data-reward-reveal data-reward-card="lead" data-name="Frame">
          <div className="bg-[#e3f4ec] content-stretch flex gap-[6px] items-center px-[10px] py-[5px] relative rounded-[999px] shrink-0" data-node-id="295:826" data-name="Frame">
            <div className="relative shrink-0 size-[6px]" data-node-id="295:827" data-name="Ellipse">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
            </div>
            <p className="[word-break:break-word]  font-bold leading-[17px] relative shrink-0 text-[#1f9d6b] text-[12px] whitespace-nowrap" data-node-id="295:828">
              Step 1 · Verified lead
            </p>
          </div>
          <p className="[word-break:break-word]  font-extrabold leading-[0] relative shrink-0 text-[#292c43] text-[72px] tracking-[-2.16px] whitespace-nowrap" data-node-id="295:829">
            <span className="font-[family-name:var(--font-bengali)] leading-[80px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              ৳
            </span>
            <span className="leading-[80px]" role="img" aria-label="300"><span aria-hidden="true" data-reward-count="300">300</span></span>
          </p>
          <p className="[word-break:break-word]  font-medium leading-[24px] min-w-full relative shrink-0 text-[#5e5a6b] text-[16px] w-[min-content]" data-node-id="295:830">
            for every friend our counsellors verify as a genuine potential student.
          </p>
          <div className="content-stretch flex flex-col gap-[10px] items-start pt-[8px] relative shrink-0" data-node-id="295:831" data-name="Frame">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="295:832" data-name="Frame">
              <div className="bg-[#1f9d6b] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[18px]" data-node-id="295:833" data-name="Frame">
                <div className="relative shrink-0 size-[11px]" data-node-id="295:834" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                </div>
              </div>
              <p className="[word-break:break-word]  font-semibold leading-[20px] relative shrink-0 text-[#292c43] text-[14px] whitespace-nowrap" data-node-id="295:836">
                Verified within 48 hours
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="295:837" data-name="Frame">
              <div className="bg-[#1f9d6b] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[18px]" data-node-id="295:838" data-name="Frame">
                <div className="relative shrink-0 size-[11px]" data-node-id="295:839" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                </div>
              </div>
              <p className="[word-break:break-word]  font-semibold leading-[20px] relative shrink-0 text-[#292c43] text-[14px] whitespace-nowrap" data-node-id="295:841">
                Credited to your wallet instantly
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="295:842" data-name="Frame">
              <div className="bg-[#1f9d6b] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[18px]" data-node-id="295:843" data-name="Frame">
                <div className="relative shrink-0 size-[11px]" data-node-id="295:844" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                </div>
              </div>
              <p className="[word-break:break-word]  font-semibold leading-[20px] relative shrink-0 text-[#292c43] text-[14px] whitespace-nowrap" data-node-id="295:846">
                No limit on how many you refer
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[14px] items-start min-w-px p-[40px] relative rounded-[12px]" data-node-id="295:847" data-reward-reveal data-reward-card="enrolment" data-reward-delay="160" style={{ backgroundImage: "linear-gradient(151.46001481204004deg, rgb(245, 138, 76) 0%, rgb(226, 83, 26) 71.429%)" }} data-name="Frame">
          <div className="bg-[rgba(255,255,255,0.2)] content-stretch flex items-center px-[10px] py-[5px] relative rounded-[999px] shrink-0" data-node-id="295:848" data-name="Frame">
            <p className="[word-break:break-word]  font-bold leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="295:849">
              Step 2 · Successful enrolment
            </p>
          </div>
          <p className="[word-break:break-word]  font-extrabold leading-[0] relative shrink-0 text-[72px] text-white tracking-[-2.16px] whitespace-nowrap" data-node-id="295:850">
            <span className="font-[family-name:var(--font-bengali)] leading-[80px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              ৳
            </span>
            <span className="leading-[80px]" role="img" aria-label="15,000"><span aria-hidden="true" data-reward-count="15000">15,000</span></span>
          </p>
          <p className="[word-break:break-word]  font-medium leading-[24px] min-w-full relative shrink-0 text-[16px] text-[rgba(255,255,255,0.88)] w-[min-content]" data-node-id="295:851">
            when your referred friend enrols at a BHE Uni partner university.
          </p>
          <div className="content-stretch flex flex-col gap-[10px] items-start pt-[8px] relative shrink-0" data-node-id="295:852" data-name="Frame">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="295:853" data-name="Frame">
              <div className="bg-white content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[18px]" data-node-id="295:854" data-name="Frame">
                <div className="relative shrink-0 size-[11px]" data-node-id="295:855" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck1} />
                </div>
              </div>
              <p className="[word-break:break-word]  font-semibold leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="295:857">
                <span className="leading-[20px]">{`On top of the `}</span>
                <span className="font-[family-name:var(--font-bengali)] leading-[20px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  ৳
                </span>
                <span className="leading-[20px]">300 lead reward</span>
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="295:858" data-name="Frame">
              <div className="bg-white content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[18px]" data-node-id="295:859" data-name="Frame">
                <div className="relative shrink-0 size-[11px]" data-node-id="295:860" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck1} />
                </div>
              </div>
              <p className="[word-break:break-word]  font-semibold leading-[20px] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="295:862">
                Tracked stage by stage in your portal
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="295:863" data-name="Frame">
              <div className="bg-white content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[18px]" data-node-id="295:864" data-name="Frame">
                <div className="relative shrink-0 size-[11px]" data-node-id="295:865" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck1} />
                </div>
              </div>
              <p className="[word-break:break-word]  font-semibold leading-[20px] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="295:867">
                Withdraw to bKash or bank
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#efecf3] content-stretch flex gap-[16px] items-center px-[24px] py-[18px] relative rounded-[12px] shrink-0 w-full" data-node-id="295:868" data-reward-reveal data-reward-delay="260" data-name="Example">
        <div className="relative shrink-0 size-[20px]" data-node-id="295:869" data-name="Icon/sparkle">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSparkle} />
        </div>
        <p className="[word-break:break-word] flex-[1_0_0]  font-semibold leading-[0] min-w-px relative text-[#292c43] text-[15px]" data-node-id="295:871">
          <span className="leading-[21px]">{`Example: refer 10 friends → 6 are verified (6 × `}</span>
          <span className="font-[family-name:var(--font-bengali)] leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            ৳
          </span>
          <span className="leading-[21px]">300) and 1 enrols (</span>
          <span className="font-[family-name:var(--font-bengali)] leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            ৳
          </span>
          <span className="leading-[21px]">15,000)</span>
        </p>
        <p className="[word-break:break-word]  font-extrabold leading-[0] relative shrink-0 text-[#293171] text-[22px] tracking-[-0.22px] whitespace-nowrap" data-node-id="295:872">
          <span className="leading-[31px]">{`= `}</span>
          <span className="font-[family-name:var(--font-bengali)] leading-[31px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            ৳
          </span>
          <span className="leading-[31px]" role="img" aria-label="16,800"><span aria-hidden="true" data-reward-count="16800">16,800</span></span>
        </p>
      </div>
    </div>
  );
}
