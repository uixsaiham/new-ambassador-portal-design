import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconChevronRight = "/app/v3/assets/ee8bba62-6699-4d17-970a-1bdfc3cae73c.svg";
const imgWiFi = "/app/v3/assets/1fc269d9-e6ab-4efd-8b69-188712aacba4.svg";
const imgIconEdit = "/app/v3/assets/eb4a5c4d-3ecd-4241-87a9-349a5d11cfa1.svg";
const imgIconUser = "/app/v3/assets/448d0a1d-9be4-4bf9-86eb-4fb66bc60e4c.svg";
const imgIconWallet = "/app/v3/assets/991e105c-9746-482d-9dac-49f080b8dbd4.svg";
const imgIconGlobe = "/app/v3/assets/52940aed-ed44-41b4-b067-12f092efa6ce.svg";
const imgIconFaceId = "/app/v3/assets/77cead56-f6a3-464e-a500-f2261d1fea2f.svg";
const imgToggle = "/app/v3/assets/7d822b30-9943-4170-8235-9dd112511fcf.svg";
const imgIconShieldCheck = "/app/v3/assets/d616cd10-ebce-43a7-a088-49d2be234bcd.svg";
const imgIconBell = "/app/v3/assets/858e414a-cd72-4c89-a6b7-048fa099ede4.svg";
const imgIconHelp = "/app/v3/assets/c59c21df-c974-4c55-b721-baa8fced865b.svg";
const imgIconInfo = "/app/v3/assets/6c93aa4d-26c5-4922-882d-46895e26eff5.svg";
const imgIconLogout = "/app/v3/assets/00ad6d33-a4bd-4e7a-b66a-c6daa2ce092e.svg";
const imgIconHome = "/app/v3/assets/c31b6f4f-dcf6-4d05-a17f-21ba84cd0fec.svg";
const imgIconReferrals = "/app/v3/assets/0533df20-01c5-4f25-b4d9-42a4d18ae6d4.svg";
const imgIconPlus = "/app/v3/assets/67ef24b2-e57c-414d-8d43-165d5e99ff0c.svg";
const imgIconWallet1 = "/app/v3/assets/b35c163b-c122-42fd-bdfc-cedee388122f.svg";
const imgIconProfile = "/app/v3/assets/2c9ed5a7-e305-475a-94ff-43c29a3bbacf.svg";
function IconChevronRight({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:65" data-name="Icon/chevron-right">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronRight}/>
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
export default function Profile() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col items-start pb-[120px] relative size-full" data-node-id="185:1002" data-name="Profile">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <div className="content-stretch flex gap-[10px] items-center overflow-clip px-[20px] py-[8px] relative shrink-0 w-full" data-node-id="185:1021" data-name="Header">
        <p className="[word-break:break-word] flex-[1_0_0] font-extrabold leading-[36px] min-w-px relative text-[30px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.75px]" data-node-id="185:1022" data-ui-type="display"><FlowText text="&#xA;          Profile&#xA;        "/></p>
        <div className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="185:1023" data-name="Edit profile">
          <div className="relative shrink-0 size-[20px]" data-node-id="185:1024" data-name="Icon/edit">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconEdit}/>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[18px] items-start overflow-clip pb-[24px] pt-[20px] px-[20px] relative shrink-0 w-full" data-node-id="185:1027" data-name="Identity">
        <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="185:1028" data-name="Frame">
          <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-center justify-center overflow-clip relative rounded-[32px] shrink-0 size-[64px]" data-node-id="185:1029" data-name="Frame">
            <p className="[word-break:break-word] font-bold leading-[24px] relative shrink-0 text-[17px] text-[color:var(--color-text-inverse,white)] tracking-[-0.1px] whitespace-nowrap" data-node-id="185:1030" data-ui-type="h3"><FlowText text="&#xA;              NJ&#xA;            "/></p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="185:1031" data-name="Frame">
            <p className="font-extrabold leading-[28px] relative shrink-0 text-[22px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.33px] whitespace-nowrap" data-node-id="185:1032" data-ui-type="h2"><FlowText text="&#xA;              Nusrat Jahan&#xA;            "/></p>
            <p className="font-normal leading-[21px] min-w-full relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] w-[min-content]" data-node-id="185:1033" data-ui-type="body"><FlowText text="&#xA;              University of Dhaka · BBA, 3rd year&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="185:1034" data-ui-type="caption"><FlowText text="&#xA;              Ambassador since July 2026&#xA;            "/></p>
          </div>
        </div>
        <div className="border-[var(--color-border-default,#e5e2eb)] border-b border-solid border-t content-stretch flex items-start overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="185:1035" data-name="Stats">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="185:1036" data-name="Frame">
            <p className="font-extrabold leading-[24px] relative shrink-0 text-[17px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.1px]" data-node-id="185:1037" data-ui-type="h3">
              9
            </p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="185:1038" data-ui-type="caption"><FlowText text="&#xA;              referrals&#xA;            "/></p>
          </div>
          <div className="bg-[var(--color-border-default,#e5e2eb)] h-[36px] relative shrink-0 w-px" data-node-id="185:1039" data-name="Rectangle"/>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pl-[16px] relative whitespace-nowrap" data-node-id="185:1040" data-name="Frame">
            <p className="font-extrabold leading-[0] relative shrink-0 text-[17px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.1px]" data-node-id="185:1041" data-ui-type="h3">
              <span className="font-bold leading-[24px]" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-currency>
                ৳
              </span>
              <span className="leading-[24px]">3,600</span>
            </p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="185:1042" data-ui-type="caption"><FlowText text="&#xA;              earned&#xA;            "/></p>
          </div>
          <div className="bg-[var(--color-border-default,#e5e2eb)] h-[36px] relative shrink-0 w-px" data-node-id="185:1043" data-name="Rectangle"/>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip pl-[16px] relative whitespace-nowrap" data-node-id="185:1044" data-name="Frame">
            <p className="font-extrabold leading-[24px] relative shrink-0 text-[17px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.1px]" data-node-id="185:1045" data-ui-type="h3"><FlowText text="&#xA;              Bronze&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="185:1046" data-ui-type="caption"><FlowText text="&#xA;              6 / 15 to Silver&#xA;            "/></p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[14px] pt-[10px] px-[20px] relative shrink-0 w-full" data-node-id="185:1047" data-name="Account">
        <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="185:1048" data-ui-type="overline"><FlowText text="&#xA;          ACCOUNT&#xA;        "/></p>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="185:1049" data-name="Gap"/>
        <div className="content-stretch flex gap-[14px] items-center overflow-clip py-[14px] relative shrink-0 w-full" data-node-id="185:1050" data-name="Row / Personal details">
          <div className="relative shrink-0 size-[20px]" data-node-id="185:1051" data-name="Icon/user">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUser}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="185:1054" data-ui-type="body-strong"><FlowText text="&#xA;            Personal details&#xA;          "/></p>
          <IconChevronRight className="relative shrink-0 size-[16px]"/>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:1057" data-name="Hairline"/>
        <a className="content-stretch cursor-pointer flex gap-[14px] items-center overflow-clip py-[14px] relative shrink-0 w-full" data-node-id="185:1058" data-name="Row / Payout methods">
          <div className="relative shrink-0 size-[20px]" data-node-id="185:1059" data-name="Icon/wallet">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)] text-left" data-node-id="185:1063" data-ui-type="body-strong"><FlowText text="&#xA;            Payout methods&#xA;          "/></p>
          <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] text-left whitespace-nowrap" data-node-id="185:1064" data-ui-type="body"><FlowText text="&#xA;            bKash&#xA;          "/></p>
          <IconChevronRight className="relative shrink-0 size-[16px]"/>
        </a>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:1067" data-name="Hairline"/>
        <div className="content-stretch flex gap-[14px] items-center overflow-clip py-[14px] relative shrink-0 w-full" data-node-id="185:1068" data-name="Row / Language">
          <div className="relative shrink-0 size-[20px]" data-node-id="185:1069" data-name="Icon/globe">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconGlobe}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="185:1072" data-ui-type="body-strong"><FlowText text="&#xA;            Language&#xA;          "/></p>
          <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="185:1073" data-ui-type="body"><FlowText text="&#xA;            English&#xA;          "/></p>
          <IconChevronRight className="relative shrink-0 size-[16px]"/>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[14px] pt-[10px] px-[20px] relative shrink-0 w-full" data-node-id="185:1076" data-name="Security">
        <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="185:1077" data-ui-type="overline"><FlowText text="&#xA;          SECURITY&#xA;        "/></p>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="185:1078" data-name="Gap"/>
        <div className="content-stretch flex gap-[14px] items-center overflow-clip py-[14px] relative shrink-0 w-full" data-node-id="185:1079" data-name="Row / Unlock with Face ID">
          <div className="relative shrink-0 size-[20px]" data-node-id="185:1080" data-name="Icon/face-id">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFaceId}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="185:1089" data-ui-type="body-strong"><FlowText text="&#xA;            Unlock with Face ID&#xA;          "/></p>
          <div className="h-[28px] relative shrink-0 w-[46px]" data-node-id="185:1090" data-name="Toggle">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgToggle}/>
          </div>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:1092" data-name="Hairline"/>
        <div className="content-stretch flex gap-[14px] items-center overflow-clip py-[14px] relative shrink-0 w-full" data-node-id="185:1093" data-name="Row / Confirm payouts with Face ID">
          <div className="relative shrink-0 size-[20px]" data-node-id="185:1094" data-name="Icon/shield-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShieldCheck}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="185:1097" data-ui-type="body-strong"><FlowText text="&#xA;            Confirm payout requests with Face ID&#xA;          "/></p>
          <div className="h-[28px] relative shrink-0 w-[46px]" data-node-id="185:1098" data-name="Toggle">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgToggle}/>
          </div>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:1100" data-name="Hairline"/>
        <div className="content-stretch flex gap-[14px] items-center overflow-clip py-[14px] relative shrink-0 w-full" data-node-id="185:1101" data-name="Row / Push notifications">
          <div className="relative shrink-0 size-[20px]" data-node-id="185:1102" data-name="Icon/bell">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBell}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="185:1105" data-ui-type="body-strong"><FlowText text="&#xA;            Push notifications&#xA;          "/></p>
          <div className="h-[28px] relative shrink-0 w-[46px]" data-node-id="185:1106" data-name="Toggle">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgToggle}/>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[14px] pt-[10px] px-[20px] relative shrink-0 w-full" data-node-id="185:1108" data-name="Support">
        <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="185:1109" data-ui-type="overline"><FlowText text="&#xA;          SUPPORT&#xA;        "/></p>
        <div className="h-[4px] relative shrink-0 w-[10px]" data-node-id="185:1110" data-name="Gap"/>
        <div className="content-stretch flex gap-[14px] items-center overflow-clip py-[14px] relative shrink-0 w-full" data-node-id="185:1111" data-name="Row / Help centre">
          <div className="relative shrink-0 size-[20px]" data-node-id="185:1112" data-name="Icon/help">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconHelp}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="185:1115" data-ui-type="body-strong"><FlowText text="&#xA;            Help centre&#xA;          "/></p>
          <IconChevronRight className="relative shrink-0 size-[16px]"/>
        </div>
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:1118" data-name="Hairline"/>
        <div className="content-stretch flex gap-[14px] items-center overflow-clip py-[14px] relative shrink-0 w-full" data-node-id="185:1119" data-name="Row / Terms & privacy">
          <div className="relative shrink-0 size-[20px]" data-node-id="185:1120" data-name="Icon/info">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconInfo}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="185:1123" data-ui-type="body-strong"><FlowText text="Terms & privacy"/></p>
          <IconChevronRight className="relative shrink-0 size-[16px]"/>
        </div>
      </div>
      <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip pt-[6px] px-[20px] relative shrink-0 w-full" data-node-id="185:1126" data-name="Log out">
        <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="185:1127" data-name="Hairline"/>
        <div className="content-stretch flex gap-[14px] items-center overflow-clip py-[16px] relative shrink-0 w-full" data-node-id="185:1128" data-name="Log out">
          <div className="relative shrink-0 size-[20px]" data-node-id="185:1129" data-name="Icon/logout">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLogout}/>
          </div>
          <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-danger,#c62828)] text-left whitespace-nowrap" data-node-id="185:1131" data-ui-type="body-strong"><FlowText text="&#xA;            Log out&#xA;          "/></p>
        </div>
        <div className="h-[8px] relative shrink-0 w-[10px]" data-node-id="185:1132" data-name="Gap"/>
        <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] text-left whitespace-nowrap" data-node-id="185:1133" data-ui-type="caption"><FlowText text="&#xA;          BHE Uni Ambassadors 2.0 · Made in Dhaka&#xA;        "/></p>
      </a>
      <div className="absolute bottom-0 h-[90px] left-0 right-0" data-node-id="200:7707" data-name="Tab Bar">
        <div className="absolute backdrop-blur-[12px] bg-[var(--surface\/glass,rgba(255,255,255,0.82))] border border-[rgba(255,255,255,0.55)] border-solid content-stretch drop-shadow-[0px_10px_15px_rgba(13,15,38,0.14)] flex items-start left-[20px] p-[6px] rounded-[34px] top-[4px]" data-node-id="I200:7707;194:8122" data-name="Glass Pill">
          <a className="content-stretch cursor-pointer flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7707;194:8123" data-name="Tab/Home">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7707;198:647" data-name="Icon/home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconHome}/>
            </div>
            <p className="[word-break:break-word] font-medium leading-[12px] relative shrink-0 text-[#4a4d66] text-[11px] text-left whitespace-nowrap" data-node-id="I200:7707;194:8125" data-ui-type="caption"><FlowText text="&#xA;              Home&#xA;            "/></p>
          </a>
          <a className="content-stretch cursor-pointer flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7707;194:8126" data-name="Tab/Referrals">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7707;198:649" data-name="Icon/referrals">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconReferrals}/>
            </div>
            <p className="[word-break:break-word] font-medium leading-[12px] relative shrink-0 text-[#4a4d66] text-[11px] text-left whitespace-nowrap" data-node-id="I200:7707;194:8128" data-ui-type="caption"><FlowText text="&#xA;              Referrals&#xA;            "/></p>
          </a>
          <div className="content-stretch flex flex-col gap-[8px] h-[56px] items-center justify-center relative shrink-0 w-[69.6px]" data-node-id="I200:7707;215:10260" data-name="Tab/Refer">
            <div className="-translate-x-1/2 absolute border-4 border-solid border-white content-stretch flex items-center justify-center left-1/2 overflow-clip rounded-[30px] shadow-[0px_8px_18px_0px_rgba(235,110,41,0.4)] size-[60px] top-[-34px]" data-node-id="I200:7707;215:10261" style={{ backgroundImage: "linear-gradient(135deg, rgb(250, 148, 77) 0%, rgb(227, 92, 26) 71.429%)" }} data-name="Refer button">
              <div className="relative shrink-0 size-[28px]" data-node-id="I200:7707;215:10262" data-name="Icon/plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPlus}/>
              </div>
            </div>
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7707;215:10263" data-name="Icon slot"/>
            <p className="[word-break:break-word] font-bold leading-[12px] relative shrink-0 text-[#ea6d28] text-[11px] whitespace-nowrap" data-node-id="I200:7707;215:10264" data-ui-type="caption"><FlowText text="&#xA;              Refer&#xA;            "/></p>
          </div>
          <a className="content-stretch cursor-pointer flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7707;194:8129" data-name="Tab/Wallet">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7707;198:654" data-name="Icon/wallet">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet1}/>
            </div>
            <p className="[word-break:break-word] font-medium leading-[12px] relative shrink-0 text-[#4a4d66] text-[11px] text-left whitespace-nowrap" data-node-id="I200:7707;194:8131" data-ui-type="caption"><FlowText text="&#xA;              Wallet&#xA;            "/></p>
          </a>
          <div className="bg-[#dbdded] content-stretch flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7707;194:8132" data-name="Tab/Profile">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7707;198:658" data-name="Icon/profile">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconProfile}/>
            </div>
            <p className="[word-break:break-word] font-bold leading-[12px] relative shrink-0 text-[#283270] text-[11px] tracking-[0.1px] whitespace-nowrap" data-node-id="I200:7707;194:8134" data-ui-type="caption"><FlowText text="&#xA;              Profile&#xA;            "/></p>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="185:1196" data-name="Home Indicator"/>
    </div>);
}
