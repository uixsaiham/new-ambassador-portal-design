import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconFileAlert = "/app/v3/assets/85d49fa1-9e01-42a3-a138-37d52f8f4c5c.svg";
const imgIconSearch = "/app/v3/assets/bb0600b3-eb93-4738-aa54-58d85eb6cb36.svg";
const imgMark = "/app/v3/assets/96dc3c32-28a9-482e-b38a-90ab4f1c0e68.svg";
const imgIconHome = "/app/v3/assets/610ce0b9-b435-48a2-b3b8-a84c74ac42b4.svg";
const imgIconShieldCheck = "/app/v3/assets/8521886d-1482-4867-891a-05dd681e390e.svg";
const imgIconWallet = "/app/v3/assets/90d7850f-6dee-4898-ad60-46a0fa14108b.svg";
const imgIconUsers = "/app/v3/assets/a58b2328-3305-4f28-a216-c12140e46c2e.svg";
const imgIconMegaphone = "/app/v3/assets/763362d1-144d-487a-a520-749a8184bdf8.svg";
const imgIconSettings = "/app/v3/assets/9fb76ddd-eba1-4e69-80c4-df966b0bf98a.svg";
const imgIconBell = "/app/v3/assets/c2e65280-0cda-4a83-af63-5682d1e52653.svg";
const imgEllipse = "/app/v3/assets/cac0d718-6ee0-41a1-be9a-f252289b53b3.svg";
const imgIconCheck = "/app/v3/assets/65b4afcf-d766-4ccf-b791-768ed17656e2.svg";
const imgIconPhone = "/app/v3/assets/4eb4e976-ff59-408e-91e4-601f04079b7e.svg";
const imgIconCalendar = "/app/v3/assets/a62a9623-f22b-4fbd-95c8-1fa8f452ea2f.svg";
const imgIconAward = "/app/v3/assets/82531bfd-79a1-47bd-ad41-53db0c96754b.svg";
const imgIconX = "/app/v3/assets/b4768dcc-0d5e-4076-9db1-a6a309f4abd9.svg";
const imgIconCheck1 = "/app/v3/assets/e8edf356-9815-40f1-9149-63acecb49cd1.svg";
function IconFileAlert({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:107" data-name="Icon/file-alert">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
    </div>);
}
function IconSearch({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:33" data-name="Icon/search">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSearch}/>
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
export default function AdminLeadVerification() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex items-start relative size-full" data-node-id="213:1060" data-name="Admin · Lead verification">
      <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex flex-col gap-[4px] h-[1024px] items-start overflow-clip px-[16px] py-[24px] relative shrink-0 w-[248px]" data-node-id="213:1061" data-name="Admin sidebar">
        <Logo className="content-stretch flex gap-[14px] items-center relative shrink-0"/>
        <div className="content-stretch flex items-start overflow-clip pb-[22px] pt-[10px] relative shrink-0" data-node-id="213:1070" data-name="Frame">
          <div className="bg-[rgba(255,255,255,0.12)] content-stretch flex items-start overflow-clip px-[8px] py-[3px] relative rounded-[6px] shrink-0" data-node-id="213:1071" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-white tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="213:1072"><FlowText text="&#xA;              ADMIN&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1073" data-name="Nav · Overview">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1074" data-name="Icon/home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconHome}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1076"><FlowText text="&#xA;            Overview&#xA;          "/></p>
        </div>
        <div className="bg-[rgba(255,255,255,0.14)] content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1077" data-name="Nav · Lead verification">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1078" data-name="Icon/shield-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShieldCheck}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-white" data-node-id="213:1081"><FlowText text="&#xA;            Lead verification&#xA;          "/></p>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="213:1082" data-name="Frame">
            <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="213:1083">
              14
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1084" data-name="Nav · Payout requests">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1085" data-name="Icon/wallet">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1089"><FlowText text="&#xA;            Payout requests&#xA;          "/></p>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="213:1090" data-name="Frame">
            <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="213:1091">
              6
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1092" data-name="Nav · Ambassadors">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1093" data-name="Icon/users">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUsers}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1098"><FlowText text="&#xA;            Ambassadors&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1099" data-name="Nav · Campaigns">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1100" data-name="Icon/megaphone">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMegaphone}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1104"><FlowText text="&#xA;            Campaigns&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1105" data-name="Nav · Settings">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1106" data-name="Icon/settings">
            <div className="absolute inset-[-0.69%]">
              <img alt="" className="block max-w-none size-full" src={imgIconSettings}/>
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1109"><FlowText text="&#xA;            Settings&#xA;          "/></p>
        </div>
        <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="213:1110" data-name="Frame"/>
        <div className="bg-[rgba(255,255,255,0.08)] content-stretch flex gap-[10px] items-center overflow-clip pl-[10px] py-[10px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1111" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] content-stretch flex items-center justify-center overflow-clip relative rounded-[17px] shrink-0 size-[34px]" data-node-id="213:1112" data-name="Frame">
            <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="213:1113"><FlowText text="&#xA;              FA&#xA;            "/></p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1114" data-name="Frame">
            <p className="font-bold leading-[18px] relative shrink-0 text-[13px] text-white" data-node-id="213:1115"><FlowText text="&#xA;              Farzana Akter&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[#bfc7eb] text-[12px]" data-node-id="213:1116"><FlowText text="Finance & verification"/></p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] h-full items-start min-w-px overflow-clip px-[36px] py-[28px] relative" data-node-id="213:1117" data-name="Main">
        <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="213:1118" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1119" data-name="Frame">
            <p className="font-extrabold leading-[36px] relative shrink-0 text-[30px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.4px]" data-node-id="213:1120"><FlowText text="&#xA;              Lead verification&#xA;            "/></p>
            <p className="font-normal leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1121">
              <span className="leading-[21px] text-[14px]"><FlowText text="Approve leads as potential to credit "/></span>
              <span className="leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                ৳
              </span>
              <span className="leading-[21px] text-[14px]"><FlowText text="300 to the ambassador."/></span>
            </p>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[8px] h-[44px] items-center overflow-clip px-[14px] relative rounded-[12px] shrink-0 w-[300px]" data-node-id="213:1122" data-name="Frame">
            <IconSearch className="relative shrink-0 size-[16px]"/>
            <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1126"><FlowText text="&#xA;              Search name, phone or ID&#xA;            "/></p>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="213:1127" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="213:1128" data-name="Icon/bell">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBell}/>
            </div>
          </div>
        </div>
        <div className="border-[var(--color-border-default,#e5e2eb)] border-b border-solid content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1131" data-name="Tabs">
          <div className="border-[var(--color-bg-brand,#283270)] border-b-2 border-solid content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1132" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1133"><FlowText text="&#xA;              Pending&#xA;            "/></p>
            <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1134" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap" data-node-id="213:1135">
                14
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1136" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1137"><FlowText text="&#xA;              Needs resubmission&#xA;            "/></p>
            <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1138" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1139">
                3
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1140" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1141"><FlowText text="&#xA;              Verified&#xA;            "/></p>
            <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1142" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1143">
                212
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1144" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1145"><FlowText text="&#xA;              Not eligible&#xA;            "/></p>
            <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1146" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1147">
                41
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-start min-h-px overflow-clip relative w-full" data-node-id="213:1148" data-name="Frame">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="213:1149" data-name="Frame">
            <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="213:1150" data-name="Table">
              <div className="[word-break:break-word] bg-[var(--color-bg-subtle,#f3f0ec)] content-stretch flex font-semibold gap-[12px] items-start leading-[14px] overflow-clip px-[18px] py-[12px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase w-full" data-node-id="213:1151" data-name="Frame">
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="213:1152"><FlowText text="&#xA;                  LEAD&#xA;                "/></p>
                <p className="relative shrink-0 w-[140px]" data-node-id="213:1153"><FlowText text="&#xA;                  AMBASSADOR&#xA;                "/></p>
                <p className="relative shrink-0 w-[170px]" data-node-id="213:1154"><FlowText text="&#xA;                  CAMPAIGN&#xA;                "/></p>
                <p className="relative shrink-0 w-[80px]" data-node-id="213:1155"><FlowText text="&#xA;                  EVIDENCE&#xA;                "/></p>
                <p className="relative shrink-0 w-[80px]" data-node-id="213:1156"><FlowText text="&#xA;                  DUE&#xA;                "/></p>
              </div>
              <div className="bg-[var(--color-bg-brand-tint,rgba(230,232,244,0.45))] border-[var(--color-bg-brand,#283270)] border-l-3 border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1157" data-name="Row · 0">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1158" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1159"><FlowText text="&#xA;                    Arif Hossain&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1160"><FlowText text="&#xA;                    Submitted 10 Dec, 9:30 AM&#xA;                  "/></p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[140px] whitespace-nowrap" data-node-id="213:1161" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1162"><FlowText text="&#xA;                    Nusrat Jahan&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1163"><FlowText text="&#xA;                    University of Dhaka&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[170px]" data-node-id="213:1164" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1165"><FlowText text="&#xA;                    Riverside Tech · Eng 2027&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1166" data-name="Frame">
                  <div className="content-stretch flex gap-[3px] items-start overflow-clip relative shrink-0" data-node-id="213:1167" data-name="Frame">
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1168" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1169" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1170" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1171" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1172" data-name="Rectangle"/>
                  </div>
                  <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1173"><FlowText text="&#xA;                    5 of 5&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1174" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1175"><FlowText text="&#xA;                    18 h left&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1176" data-name="Row · 1">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1177" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1178"><FlowText text="&#xA;                    Sumaiya Islam&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1179"><FlowText text="&#xA;                    Submitted 9 Dec, 6:12 PM&#xA;                  "/></p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[140px] whitespace-nowrap" data-node-id="213:1180" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1181"><FlowText text="&#xA;                    Rakib Hasan&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1182"><FlowText text="&#xA;                    NSU&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[170px]" data-node-id="213:1183" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1184"><FlowText text="&#xA;                    Northbridge · MSc&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1185" data-name="Frame">
                  <div className="content-stretch flex gap-[3px] items-start overflow-clip relative shrink-0" data-node-id="213:1186" data-name="Frame">
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1187" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1188" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1189" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1190" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1191" data-name="Rectangle"/>
                  </div>
                  <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1192"><FlowText text="&#xA;                    5 of 5&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1193" data-name="Frame">
                  <p className="[word-break:break-word] font-bold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-accent,#c4531a)] whitespace-nowrap" data-node-id="213:1194"><FlowText text="&#xA;                    3 h left&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1195" data-name="Row · 2">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1196" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1197"><FlowText text="&#xA;                    Tanjim Ahmed&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1198"><FlowText text="&#xA;                    Submitted 9 Dec, 2:40 PM&#xA;                  "/></p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[140px] whitespace-nowrap" data-node-id="213:1199" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1200"><FlowText text="&#xA;                    Nusrat Jahan&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1201"><FlowText text="&#xA;                    University of Dhaka&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[170px]" data-node-id="213:1202" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1203"><FlowText text="&#xA;                    Westmoor · MBA&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1204" data-name="Frame">
                  <div className="content-stretch flex gap-[3px] items-start overflow-clip relative shrink-0" data-node-id="213:1205" data-name="Frame">
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1206" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1207" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1208" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1209" data-name="Rectangle"/>
                    <div className="bg-[var(--color-bg-muted,#e8e5e2)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1210" data-name="Rectangle"/>
                  </div>
                  <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1211"><FlowText text="&#xA;                    4 of 5&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1212" data-name="Frame">
                  <p className="[word-break:break-word] font-bold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-accent,#c4531a)] whitespace-nowrap" data-node-id="213:1213"><FlowText text="&#xA;                    6 h left&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1214" data-name="Row · 3">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1215" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1216"><FlowText text="&#xA;                    Mim Akter&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1217"><FlowText text="&#xA;                    Submitted 9 Dec, 11:05 AM&#xA;                  "/></p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[140px] whitespace-nowrap" data-node-id="213:1218" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1219"><FlowText text="&#xA;                    Sabbir Rahman&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1220"><FlowText text="&#xA;                    BUET&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[170px]" data-node-id="213:1221" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1222"><FlowText text="&#xA;                    Mapleton · BSc CS&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1223" data-name="Frame">
                  <div className="content-stretch flex gap-[3px] items-start overflow-clip relative shrink-0" data-node-id="213:1224" data-name="Frame">
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1225" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1226" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1227" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1228" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1229" data-name="Rectangle"/>
                  </div>
                  <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1230"><FlowText text="&#xA;                    5 of 5&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1231" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1232"><FlowText text="&#xA;                    22 h left&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1233" data-name="Row · 4">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1234" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1235"><FlowText text="&#xA;                    Rifat Karim&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1236"><FlowText text="&#xA;                    Submitted 8 Dec, 8:20 PM&#xA;                  "/></p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[140px] whitespace-nowrap" data-node-id="213:1237" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1238"><FlowText text="&#xA;                    Anika Tabassum&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1239"><FlowText text="&#xA;                    JU&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[170px]" data-node-id="213:1240" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1241"><FlowText text="&#xA;                    Harbourview · Nursing&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1242" data-name="Frame">
                  <div className="content-stretch flex gap-[3px] items-start overflow-clip relative shrink-0" data-node-id="213:1243" data-name="Frame">
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1244" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1245" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1246" data-name="Rectangle"/>
                    <div className="bg-[var(--color-bg-muted,#e8e5e2)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1247" data-name="Rectangle"/>
                    <div className="bg-[var(--color-bg-muted,#e8e5e2)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1248" data-name="Rectangle"/>
                  </div>
                  <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1249"><FlowText text="&#xA;                    3 of 5&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1250" data-name="Frame">
                  <p className="[word-break:break-word] font-bold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-accent,#c4531a)] whitespace-nowrap" data-node-id="213:1251"><FlowText text="&#xA;                    Overdue&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1252" data-name="Row · 5">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1253" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1254"><FlowText text="&#xA;                    Shafin Chowdhury&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1255"><FlowText text="&#xA;                    Submitted 8 Dec, 4:55 PM&#xA;                  "/></p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[140px] whitespace-nowrap" data-node-id="213:1256" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1257"><FlowText text="&#xA;                    Rakib Hasan&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1258"><FlowText text="&#xA;                    NSU&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[170px]" data-node-id="213:1259" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1260"><FlowText text="&#xA;                    Northbridge · MSc&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1261" data-name="Frame">
                  <div className="content-stretch flex gap-[3px] items-start overflow-clip relative shrink-0" data-node-id="213:1262" data-name="Frame">
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1263" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1264" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1265" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1266" data-name="Rectangle"/>
                    <div className="bg-[var(--color-icon-success,#15803d)] relative rounded-[3px] shrink-0 size-[10px]" data-node-id="213:1267" data-name="Rectangle"/>
                  </div>
                  <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1268"><FlowText text="&#xA;                    5 of 5&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1269" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1270"><FlowText text="&#xA;                    30 h left&#xA;                  "/></p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex flex-col gap-[16px] h-full items-start overflow-clip px-[24px] py-[22px] relative rounded-[16px] shrink-0 w-[440px]" data-node-id="213:1271" data-name="Review panel">
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="213:1272" data-name="Frame">
              <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-node-id="213:1273" data-name="Frame">
                <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1274"><FlowText text="&#xA;                  AH&#xA;                "/></p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1275" data-name="Frame">
                <p className="font-extrabold leading-[24px] relative shrink-0 text-[17px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.1px]" data-node-id="213:1276"><FlowText text="&#xA;                  Arif Hossain&#xA;                "/></p>
                <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1277"><FlowText text="&#xA;                  +880 1819 224 466 · by Nusrat Jahan&#xA;                "/></p>
              </div>
              <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1278" data-name="Frame">
                <div className="relative shrink-0 size-[6px]" data-node-id="213:1279" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
                </div>
                <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#c4531a)] whitespace-nowrap" data-node-id="213:1280"><FlowText text="&#xA;                  Pending&#xA;                "/></p>
              </div>
            </div>
            <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="213:1281" data-name="Rectangle"/>
            <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="213:1282"><FlowText text="&#xA;              EVIDENCE&#xA;            "/></p>
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="213:1283" data-name="Frame">
              <div className="bg-[var(--color-bg-muted,#e8e5e2)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex h-[54px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[44px]" data-node-id="213:1284" data-name="Frame">
                <IconFileAlert className="relative shrink-0 size-[18px]"/>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1288" data-name="Frame">
                <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1289"><FlowText text="&#xA;                  Academic certificate&#xA;                "/></p>
                <p className="font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-brand,#323d86)]" data-node-id="213:1290"><FlowText text="&#xA;                  HSC_Transcript_Arif.pdf&#xA;                "/></p>
                <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1291"><FlowText text="&#xA;                  GPA 4.75 · Dhaka Board 2024&#xA;                "/></p>
              </div>
              <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-center justify-center overflow-clip relative rounded-[6px] shrink-0 size-[22px]" data-node-id="213:1292" data-name="Frame">
                <div className="relative shrink-0 size-[13px]" data-node-id="213:1293" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="213:1295" data-name="Frame">
              <div className="bg-[var(--color-bg-muted,#e8e5e2)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex h-[54px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[44px]" data-node-id="213:1296" data-name="Frame">
                <IconFileAlert className="relative shrink-0 size-[18px]"/>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1300" data-name="Frame">
                <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1301"><FlowText text="&#xA;                  Passport&#xA;                "/></p>
                <p className="font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-brand,#323d86)]" data-node-id="213:1302"><FlowText text="&#xA;                  Passport_Arif.jpg&#xA;                "/></p>
                <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1303"><FlowText text="&#xA;                  A0 •••• 4471 · expires 2034&#xA;                "/></p>
              </div>
              <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-center justify-center overflow-clip relative rounded-[6px] shrink-0 size-[22px]" data-node-id="213:1304" data-name="Frame">
                <div className="relative shrink-0 size-[13px]" data-node-id="213:1305" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="213:1307" data-name="Frame">
              <div className="bg-[var(--color-bg-muted,#e8e5e2)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex h-[54px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[44px]" data-node-id="213:1308" data-name="Frame">
                <IconFileAlert className="relative shrink-0 size-[18px]"/>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1312" data-name="Frame">
                <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1313"><FlowText text="&#xA;                  English test&#xA;                "/></p>
                <p className="font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-brand,#323d86)]" data-node-id="213:1314"><FlowText text="&#xA;                  IELTS_TRF_6.5.pdf&#xA;                "/></p>
                <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1315"><FlowText text="&#xA;                  Overall 6.5 · L7 R6.5 W6 S6.5&#xA;                "/></p>
              </div>
              <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-center justify-center overflow-clip relative rounded-[6px] shrink-0 size-[22px]" data-node-id="213:1316" data-name="Frame">
                <div className="relative shrink-0 size-[13px]" data-node-id="213:1317" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="213:1319" data-name="Frame">
              <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[44px]" data-node-id="213:1320" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="213:1321" data-name="Icon/phone">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1324" data-name="Frame">
                <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1325"><FlowText text="&#xA;                  SMS consent confirmed&#xA;                "/></p>
                <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1326"><FlowText text="&#xA;                  10 Dec, 9:15 AM from +880 1819 224 466&#xA;                "/></p>
              </div>
              <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-center justify-center overflow-clip relative rounded-[6px] shrink-0 size-[22px]" data-node-id="213:1327" data-name="Frame">
                <div className="relative shrink-0 size-[13px]" data-node-id="213:1328" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="213:1330" data-name="Frame">
              <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[44px]" data-node-id="213:1331" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="213:1332" data-name="Icon/calendar">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCalendar}/>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1335" data-name="Frame">
                <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1336"><FlowText text="&#xA;                  Study plan&#xA;                "/></p>
                <p className="font-normal leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1337">
                  <span className="leading-[17px] text-[12px]"><FlowText text="Sep 2027 intake · "/></span>
                  <span className="leading-[17px] text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                    ৳
                  </span>
                  <span className="leading-[17px] text-[12px]"><FlowText text="18–22 lakh per year"/></span>
                </p>
              </div>
              <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-center justify-center overflow-clip relative rounded-[6px] shrink-0 size-[22px]" data-node-id="213:1338" data-name="Frame">
                <div className="relative shrink-0 size-[13px]" data-node-id="213:1339" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
                </div>
              </div>
            </div>
            <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="213:1341" data-name="Frame"/>
            <div className="bg-[var(--color-border-default,#e5e2eb)] h-px relative shrink-0 w-full" data-node-id="213:1342" data-name="Rectangle"/>
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1343" data-name="Frame">
              <div className="relative shrink-0 size-[14px]" data-node-id="213:1344" data-name="Icon/award">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconAward}/>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[0] min-w-px relative text-[0px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1347">
                <span className="leading-[17px] text-[12px]"><FlowText text="Approving credits "/></span>
                <span className="leading-[17px] text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  ৳
                </span>
                <span className="leading-[17px] text-[12px]"><FlowText text="300 to Nusrat Jahan and notifies her instantly."/></span>
              </p>
            </div>
            <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1348" data-name="Frame">
              <div className="border border-[var(--color-border-danger,#c62828)] border-solid content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[18px] py-[12px] relative rounded-[12px] shrink-0" data-node-id="213:1349" data-name="Button · Not eligible">
                <div className="relative shrink-0 size-[16px]" data-node-id="213:1350" data-name="Icon/x">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
                </div>
                <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-danger,#c62828)] whitespace-nowrap" data-node-id="213:1352"><FlowText text="&#xA;                  Not eligible&#xA;                "/></p>
              </div>
              <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-w-px overflow-clip px-[18px] py-[12px] relative rounded-[12px]" data-node-id="213:1353" data-name="Button · Verify as potential · ৳300">
                <div className="relative shrink-0 size-[16px]" data-node-id="213:1354" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck1}/>
                </div>
                <p className="[word-break:break-word] font-bold leading-[0] relative shrink-0 text-[13px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap" data-node-id="213:1356">
                  <span className="leading-[18px]"><FlowText text="Verify as potential · "/></span>
                  <span className="leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                    ৳
                  </span>
                  <span className="leading-[18px]">300</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
