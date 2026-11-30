"use client";
import { useRef } from "react";
import Image from "next/image";
import { usePayoutMotion } from "./usePayoutMotion";
import motion from "./payout-motion.module.css";

// Layout and local assets adapted from the supplied Figma design.
const imgIconPhone = "/landing/8c8fdbca-6daa-4278-b6d6-1e85fbc93db0.svg";
const imgIconBank = "/landing/1a7969e6-7c10-42eb-94a2-9d23ff16d46d.svg";

export default function Payouts() {
  const ref = useRef<HTMLDivElement>(null);
  usePayoutMotion(ref);
  return (
    <div ref={ref} className={`${motion.motion} bg-white content-stretch flex gap-[80px] items-center px-[120px] py-[80px] relative size-full`} data-node-id="296:587" data-name="Payouts">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-node-id="296:588" data-payout-copy data-name="Frame">
        <h2 className="[word-break:break-word]  font-extrabold leading-[52px] min-w-full relative shrink-0 text-[#292c43] text-[44px] tracking-[-1.1px] w-[min-content]" data-node-id="296:590" data-payout-heading>
          Withdraw to bKash or your bank.
        </h2>
        <p className="[word-break:break-word]  font-medium leading-[26px] min-w-full relative shrink-0 text-[#5e5a6b] text-[17px] w-[min-content]" data-node-id="296:591" data-payout-description>
          Request a payout whenever you like. Our finance team reviews it and sends the money manually. You get the transaction ID and receipt right in your portal.
        </p>
        <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-node-id="296:592" data-name="Frame">
          <div className="border-[#e8e5e0] border-b border-solid content-stretch flex gap-[16px] items-start py-[14px] relative shrink-0 w-full" data-node-id="296:593" data-payout-step data-name="Frame">
            <div className="bg-[#efecf3] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-node-id="296:594" data-name="Frame">
              <p className="[word-break:break-word]  font-extrabold leading-[20px] relative shrink-0 text-[#293171] text-[14px] whitespace-nowrap" data-node-id="296:595">
                1
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative whitespace-nowrap" data-node-id="296:596" data-name="Frame">
              <p className=" font-extrabold leading-[22px] relative shrink-0 text-[#292c43] text-[16px]" data-node-id="296:597">
                Request a payout
              </p>
              <p className=" font-medium leading-[20px] relative shrink-0 text-[#5e5a6b] text-[14px]" data-node-id="296:598">
                Choose bKash or bank and enter the amount.
              </p>
            </div>
          </div>
          <div className="border-[#e8e5e0] border-b border-solid content-stretch flex gap-[16px] items-start py-[14px] relative shrink-0 w-full" data-node-id="296:599" data-payout-step data-name="Frame">
            <div className="bg-[#efecf3] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-node-id="296:600" data-name="Frame">
              <p className="[word-break:break-word]  font-extrabold leading-[20px] relative shrink-0 text-[#293171] text-[14px] whitespace-nowrap" data-node-id="296:601">
                2
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative whitespace-nowrap" data-node-id="296:602" data-name="Frame">
              <p className=" font-extrabold leading-[22px] relative shrink-0 text-[#292c43] text-[16px]" data-node-id="296:603">
                Admin review
              </p>
              <p className=" font-medium leading-[20px] relative shrink-0 text-[#5e5a6b] text-[14px]" data-node-id="296:604">
                Our team checks the request and approves it.
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-start py-[14px] relative shrink-0 w-full" data-node-id="296:605" data-payout-step data-name="Frame">
            <div className="bg-[#efecf3] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-node-id="296:606" data-name="Frame">
              <p className="[word-break:break-word]  font-extrabold leading-[20px] relative shrink-0 text-[#293171] text-[14px] whitespace-nowrap" data-node-id="296:607">
                3
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative whitespace-nowrap" data-node-id="296:608" data-name="Frame">
              <p className=" font-extrabold leading-[22px] relative shrink-0 text-[#292c43] text-[16px]" data-node-id="296:609">
                Paid with proof
              </p>
              <p className=" font-medium leading-[20px] relative shrink-0 text-[#5e5a6b] text-[14px]" data-node-id="296:610">
                Money is sent with a TrxID and downloadable receipt.
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[10px] items-start pt-[12px] relative shrink-0" data-node-id="296:611" data-payout-methods data-name="Frame">
          <div className="border border-[#e8e5e0] border-solid content-stretch flex gap-[8px] items-center pl-[12px] pr-[14px] py-[9px] relative rounded-[8px] shrink-0" data-node-id="296:612" data-name="Frame">
            <div className="relative shrink-0 size-[16px]" data-node-id="296:613" data-name="Icon/phone">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone} />
            </div>
            <p className="[word-break:break-word]  font-bold leading-[20px] relative shrink-0 text-[#292c43] text-[14px] whitespace-nowrap" data-node-id="296:616">
              bKash
            </p>
          </div>
          <div className="border border-[#e8e5e0] border-solid content-stretch flex gap-[8px] items-center pl-[12px] pr-[14px] py-[9px] relative rounded-[8px] shrink-0" data-node-id="296:617" data-name="Frame">
            <div className="relative shrink-0 size-[16px]" data-node-id="296:618" data-name="Icon/bank">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBank} />
            </div>
            <p className="[word-break:break-word]  font-bold leading-[20px] relative shrink-0 text-[#292c43] text-[14px] whitespace-nowrap" data-node-id="296:621">
              Bank transfer
            </p>
          </div>
        </div>
      </div>
      <div className={motion.photoComposition} data-name="Payout visual">
        <div className={motion.studentPhoto} data-payout-card>
          <Image src="/landing/happy-student-payout-hq.png" unoptimized alt="A happy Bangladeshi university student smiling while checking her phone on campus" fill sizes="(max-width: 760px) 100vw, 560px" />
        </div>
        <span className={motion.photoSparkle} aria-hidden="true">✦</span>
      </div>
    </div>
  );
}
