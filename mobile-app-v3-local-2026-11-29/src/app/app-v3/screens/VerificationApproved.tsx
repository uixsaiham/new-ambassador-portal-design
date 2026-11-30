import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgWiFi = "/app/v3/assets/38ef4422-e93e-44dd-ab2a-4f4bcaefd647.svg";
const imgIconX = "/app/v3/assets/00e83ae8-cde2-4d3e-91ca-5edecfaaecd2.svg";
const imgIconCheck = "/app/v3/assets/0a07eb88-72c3-4866-a5a2-4d9ae6337668.svg";
const imgIconGraduationCap = "/app/v3/assets/f5eb2994-edd7-4177-862a-897c4a962b07.svg";
const imgIconWallet = "/app/v3/assets/f994845e-808d-4413-87c9-378fb3ef7118.svg";
const imgIconPlus = "/app/v3/assets/987f71e2-a805-46e2-930e-51979e6b70f8.svg";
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
export default function VerifyLeadVerified() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start relative size-full" data-node-id="207:1169" data-name="Verify lead · Verified">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="207:1188" data-name="Header">
        <a className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="207:1189" data-name="Close">
          <div className="relative shrink-0 size-[20px]" data-node-id="207:1190" data-name="Icon/x">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
          </div>
        </a>
        <div className="content-stretch flex flex-[1_0_0] items-start justify-center min-w-px overflow-clip relative" data-node-id="207:1192" data-name="Frame">
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:1193" data-ui-type="body-strong"><FlowText text="&#xA;            Lead verification&#xA;          "/></p>
        </div>
        <div className="relative shrink-0 size-[40px]" data-node-id="207:1194" data-name="Frame"/>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center overflow-clip pb-[26px] pt-[28px] px-[20px] relative shrink-0 w-full" data-node-id="207:1195" data-name="Status">
        <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex items-center justify-center overflow-clip relative rounded-[36px] shrink-0 size-[72px]" data-node-id="207:1196" data-name="Frame">
          <div className="relative shrink-0 size-[32px]" data-node-id="207:1197" data-name="Icon/check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
          </div>
        </div>
        <div className="h-[6px] relative shrink-0 w-[10px]" data-node-id="207:1199" data-name="Gap"/>
        <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[44px] text-[color:var(--color-text-success,#15803d)] tracking-[-1.32px] whitespace-nowrap" data-node-id="207:1200" data-ui-type="amount">
          <span className="leading-[52px]">+</span>
          <span className="font-bold leading-[52px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[52px]">300</span>
        </p>
        <p className="[word-break:break-word] font-extrabold leading-[29px] min-w-full relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] text-center tracking-[-0.6px] w-[min-content]" data-node-id="207:1201" data-ui-type="h1"><FlowText text="&#xA;          Arif is a potential student&#xA;        "/></p>
        <p className="[word-break:break-word] font-normal leading-[0] min-w-full relative shrink-0 text-[0px] text-[color:var(--color-text-secondary,#6b6882)] text-center w-[min-content]" data-node-id="207:1202" data-ui-type="amount">
          <span className="leading-[21px] text-[14px]"><FlowText text="Tanvir verified his documents on 11 Dec. "/></span>
          <span className="leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
            ৳
          </span>
          <span className="leading-[21px] text-[14px]"><FlowText text="300 is now in your wallet."/></span>
        </p>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip px-[20px] relative shrink-0 w-full" data-node-id="207:1203" data-name="Next">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="207:1204" data-name="Hairline"/>
        <div className="content-stretch flex gap-[14px] items-center overflow-clip py-[18px] relative shrink-0 w-full" data-node-id="207:1205" data-name="Frame">
          <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="207:1206" data-name="Frame">
            <div className="relative shrink-0 size-[20px]" data-node-id="207:1207" data-name="Icon/graduation-cap">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconGraduationCap}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="207:1210" data-name="Frame">
            <p className="font-semibold leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="207:1211" data-ui-type="amount">
              <span className="leading-[21px] text-[14px]"><FlowText text="Next: "/></span>
              <span className="font-bold leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="leading-[21px] text-[14px]"><FlowText text="25,000 when Arif enrols"/></span>
            </p>
            <p className="font-normal leading-[17px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="207:1212" data-ui-type="caption"><FlowText text="&#xA;              His advisor will call him within 2 working days.&#xA;            "/></p>
          </div>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="207:1213" data-name="Hairline"/>
      </div>
      <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="207:1214" data-name="Spacer"/>
      <div className="content-stretch cursor-pointer flex flex-col gap-[10px] items-start overflow-clip pb-[40px] px-[20px] relative shrink-0 w-full" data-node-id="207:1215" data-name="CTA">
        <a className="bg-[var(--color-bg-brand,#283270)] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="207:1216" data-name="Button · View wallet" data-ui-button="secondary">
          <div className="relative shrink-0 size-[18px]" data-node-id="207:1217" data-name="Icon/wallet">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="207:1221" data-ui-type="body-strong"><FlowText text="&#xA;            View wallet&#xA;          "/></p>
        </a>
        <a className="border border-[var(--color-border-strong,#c9c6d4)] border-solid content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[22px] py-[17px] relative rounded-[999px] shrink-0 w-full" data-node-id="207:1222" data-name="Button · Refer another friend" data-ui-button="primary">
          <div className="relative shrink-0 size-[18px]" data-node-id="207:1223" data-name="Icon/plus">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPlus}/>
          </div>
          <p className="[word-break:break-word] font-bold leading-[20px] relative shrink-0 text-[15px] text-[color:var(--color-text-primary,#1a1832)] text-left whitespace-nowrap" data-node-id="207:1225" data-ui-type="body-strong"><FlowText text="&#xA;            Refer another friend&#xA;          "/></p>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="207:1226" data-name="Home Indicator"/>
    </div>);
}
