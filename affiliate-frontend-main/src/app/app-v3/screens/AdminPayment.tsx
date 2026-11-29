import { FlowInput } from "../flow-runtime";
import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconBell = "/app/v3/assets/e179bcab-65cd-4ea4-adc7-13b3502a1993.svg";
const imgIconCalendar = "/app/v3/assets/440bc0b9-9766-4285-87ee-58378cceb14d.svg";
const imgIconChevronDown = "/app/v3/assets/9a67177c-b86b-4942-af7e-72b0338a1e1b.svg";
const imgIconShieldCheck = "/app/v3/assets/1143788e-632b-4e72-825b-71c4e48aad65.svg";
const imgIconSearch = "/app/v3/assets/0952ed82-0fb0-4b5d-8cc9-0df77eef0cd0.svg";
const imgMark = "/app/v3/assets/969934fe-22bd-4b73-bf67-c62b636dd593.svg";
const imgIconHome = "/app/v3/assets/e076ac92-a4c7-4eac-a684-df85f4a4bac9.svg";
const imgIconShieldCheck1 = "/app/v3/assets/62beff94-3ec8-4b20-9fac-4d528928e58c.svg";
const imgIconWallet = "/app/v3/assets/b7fbe6e0-4a3f-4ced-ab19-a9be4c6b73ed.svg";
const imgIconUsers = "/app/v3/assets/a0306c37-ff96-4f20-8d15-156030d227ff.svg";
const imgIconMegaphone = "/app/v3/assets/8aa55b7b-4200-423b-98aa-d9276decc74c.svg";
const imgIconSettings = "/app/v3/assets/ac3392fb-88d3-4851-ad98-923864b86c5c.svg";
const imgIconBell1 = "/app/v3/assets/ca393b79-1cff-4fbc-b41a-5ccc51a17435.svg";
const imgIconPhone = "/app/v3/assets/bb45262e-5fe0-4ed8-8311-3538492b355c.svg";
const imgEllipse = "/app/v3/assets/c463ae80-d26d-4e91-9dfa-d29f05823d32.svg";
const imgIconBank = "/app/v3/assets/2c4e5124-8c1b-4a52-b837-c2bdf0661937.svg";
const imgEllipse1 = "/app/v3/assets/50c32894-4749-4144-b40d-9fe63a6067ff.svg";
const imgEllipse2 = "/app/v3/assets/599b8a13-0e6b-410e-85cb-fa4d91ca45e8.svg";
const imgIconCheck = "/app/v3/assets/91290a79-c533-4a0b-a6f6-f858b823ef3b.svg";
const imgIconCheck1 = "/app/v3/assets/969178c2-b3ca-4667-b7a1-b7d839899311.svg";
const imgIconX = "/app/v3/assets/57ab7c73-6761-4c99-a66f-cd109f3e2917.svg";
const imgIconPhone1 = "/app/v3/assets/0b8be7eb-e906-4835-8d93-7af593cc2c69.svg";
const imgIconCopy = "/app/v3/assets/23cd3535-4394-43b8-a1d4-de548c585183.svg";
const imgIconFileAlert = "/app/v3/assets/0883638e-6323-4a3b-98c0-6334e2e25c10.svg";
function IconBell({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:29" data-name="Icon/bell">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBell}/>
    </div>);
}
function IconCalendar({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:87" data-name="Icon/calendar">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCalendar}/>
    </div>);
}
function IconChevronDown({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:71" data-name="Icon/chevron-down">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChevronDown}/>
    </div>);
}
function IconShieldCheck({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="28:358" data-name="Icon/shield-check">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShieldCheck}/>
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
export default function AdminMarkAsPaid() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex items-start relative size-full" data-node-id="213:1621" data-name="Admin · Mark as paid">
      <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex flex-col gap-[4px] h-[1024px] items-start overflow-clip px-[16px] py-[24px] relative shrink-0 w-[248px]" data-node-id="213:1622" data-name="Admin sidebar">
        <Logo className="content-stretch flex gap-[14px] items-center relative shrink-0"/>
        <div className="content-stretch flex items-start overflow-clip pb-[22px] pt-[10px] relative shrink-0" data-node-id="213:1631" data-name="Frame">
          <div className="bg-[rgba(255,255,255,0.12)] content-stretch flex items-start overflow-clip px-[8px] py-[3px] relative rounded-[6px] shrink-0" data-node-id="213:1632" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-white tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="213:1633"><FlowText text="&#xA;              ADMIN&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1634" data-name="Nav · Overview">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1635" data-name="Icon/home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconHome}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1637"><FlowText text="&#xA;            Overview&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1638" data-name="Nav · Lead verification">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1639" data-name="Icon/shield-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShieldCheck1}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1642"><FlowText text="&#xA;            Lead verification&#xA;          "/></p>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="213:1643" data-name="Frame">
            <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="213:1644">
              14
            </p>
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0.14)] content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1645" data-name="Nav · Payout requests">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1646" data-name="Icon/wallet">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-white" data-node-id="213:1650"><FlowText text="&#xA;            Payout requests&#xA;          "/></p>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="213:1651" data-name="Frame">
            <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="213:1652">
              6
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1653" data-name="Nav · Ambassadors">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1654" data-name="Icon/users">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUsers}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1659"><FlowText text="&#xA;            Ambassadors&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1660" data-name="Nav · Campaigns">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1661" data-name="Icon/megaphone">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMegaphone}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1665"><FlowText text="&#xA;            Campaigns&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1666" data-name="Nav · Settings">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1667" data-name="Icon/settings">
            <div className="absolute inset-[-0.69%]">
              <img alt="" className="block max-w-none size-full" src={imgIconSettings}/>
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1670"><FlowText text="&#xA;            Settings&#xA;          "/></p>
        </div>
        <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="213:1671" data-name="Frame"/>
        <div className="bg-[rgba(255,255,255,0.08)] content-stretch flex gap-[10px] items-center overflow-clip pl-[10px] py-[10px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1672" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] content-stretch flex items-center justify-center overflow-clip relative rounded-[17px] shrink-0 size-[34px]" data-node-id="213:1673" data-name="Frame">
            <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="213:1674"><FlowText text="&#xA;              FA&#xA;            "/></p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1675" data-name="Frame">
            <p className="font-bold leading-[18px] relative shrink-0 text-[13px] text-white" data-node-id="213:1676"><FlowText text="&#xA;              Farzana Akter&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[#bfc7eb] text-[12px]" data-node-id="213:1677"><FlowText text="Finance & verification"/></p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] h-full items-start min-w-px overflow-clip px-[36px] py-[28px] relative" data-node-id="213:1678" data-name="Main">
        <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="213:1679" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1680" data-name="Frame">
            <p className="font-extrabold leading-[36px] relative shrink-0 text-[30px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.4px]" data-node-id="213:1681"><FlowText text="&#xA;              Payout requests&#xA;            "/></p>
            <p className="font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1682"><FlowText text="&#xA;              Review, approve, then send money manually by bKash or bank.&#xA;            "/></p>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[8px] h-[44px] items-center overflow-clip px-[14px] relative rounded-[12px] shrink-0 w-[300px]" data-node-id="213:1683" data-name="Frame">
            <IconSearch className="relative shrink-0 size-[16px]"/>
            <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1687"><FlowText text="&#xA;              Search name, phone or ID&#xA;            "/></p>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="213:1688" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="213:1689" data-name="Icon/bell">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBell1}/>
            </div>
          </div>
        </div>
        <div className="border-[var(--color-border-default,#e5e2eb)] border-b border-solid content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1692" data-name="Tabs">
          <div className="content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1693" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1694"><FlowText text="&#xA;              Pending review&#xA;            "/></p>
            <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1695" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1696">
                6
              </p>
            </div>
          </div>
          <div className="border-[var(--color-bg-brand,#283270)] border-b-2 border-solid content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1697" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1698"><FlowText text="&#xA;              Approved · to pay&#xA;            "/></p>
            <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1699" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap" data-node-id="213:1700">
                4
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1701" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1702"><FlowText text="&#xA;              Paid&#xA;            "/></p>
            <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1703" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1704">
                318
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1705" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1706"><FlowText text="&#xA;              Declined&#xA;            "/></p>
            <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1707" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1708">
                9
              </p>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-start overflow-clip relative rounded-[16px] shrink-0 w-full whitespace-nowrap" data-node-id="213:1709" data-name="Summary">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip px-[22px] py-[16px] relative" data-node-id="213:1710" data-name="Frame">
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1711"><FlowText text="&#xA;              Waiting for review&#xA;            "/></p>
            <p className="font-extrabold leading-[0] relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px]" data-node-id="213:1712">
              <span className="font-bold leading-[30px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                ৳
              </span>
              <span className="leading-[30px]">14,600</span>
            </p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1713"><FlowText text="&#xA;              6 requests&#xA;            "/></p>
          </div>
          <div className="border-[var(--color-border-default,#e5e2eb)] border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip px-[22px] py-[16px] relative" data-node-id="213:1714" data-name="Frame">
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1715"><FlowText text="&#xA;              Approved, not yet sent&#xA;            "/></p>
            <p className="font-extrabold leading-[0] relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px]" data-node-id="213:1716">
              <span className="font-bold leading-[30px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                ৳
              </span>
              <span className="leading-[30px]">9,300</span>
            </p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1717"><FlowText text="&#xA;              4 · oldest 1 day&#xA;            "/></p>
          </div>
          <div className="border-[var(--color-border-default,#e5e2eb)] border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip px-[22px] py-[16px] relative" data-node-id="213:1718" data-name="Frame">
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1719"><FlowText text="&#xA;              Paid this month&#xA;            "/></p>
            <p className="font-extrabold leading-[0] relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px]" data-node-id="213:1720">
              <span className="font-bold leading-[30px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                ৳
              </span>
              <span className="leading-[30px]">96,400</span>
            </p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1721"><FlowText text="&#xA;              118 payouts&#xA;            "/></p>
          </div>
          <div className="border-[var(--color-border-default,#e5e2eb)] border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip px-[22px] py-[16px] relative" data-node-id="213:1722" data-name="Frame">
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1723"><FlowText text="&#xA;              Avg. time to pay&#xA;            "/></p>
            <p className="font-extrabold leading-[30px] relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px]" data-node-id="213:1724"><FlowText text="&#xA;              19 h&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1725"><FlowText text="&#xA;              target under 48 h&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-start min-h-px overflow-clip relative w-full" data-node-id="213:1726" data-name="Frame">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="213:1727" data-name="Frame">
            <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="213:1728" data-name="Table">
              <div className="[word-break:break-word] bg-[var(--color-bg-subtle,#f3f0ec)] content-stretch flex font-semibold gap-[12px] items-start leading-[14px] overflow-clip px-[18px] py-[12px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase w-full" data-node-id="213:1729" data-name="Frame">
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="213:1730"><FlowText text="&#xA;                  REQUEST&#xA;                "/></p>
                <p className="relative shrink-0 w-[80px]" data-node-id="213:1731"><FlowText text="&#xA;                  AMOUNT&#xA;                "/></p>
                <p className="relative shrink-0 w-[140px]" data-node-id="213:1732"><FlowText text="&#xA;                  METHOD&#xA;                "/></p>
                <p className="relative shrink-0 w-[120px]" data-node-id="213:1733"><FlowText text="&#xA;                  CHECKS&#xA;                "/></p>
                <p className="relative shrink-0 w-[100px]" data-node-id="213:1734"><FlowText text="&#xA;                  REQUESTED&#xA;                "/></p>
              </div>
              <div className="bg-[var(--color-bg-brand-tint,rgba(230,232,244,0.45))] border-[var(--color-bg-brand,#283270)] border-l-3 border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1735" data-name="Row · 0">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1736" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1737"><FlowText text="&#xA;                    Nusrat Jahan&#xA;                  " amount/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1738"><FlowText text="&#xA;                    REQ-10582&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1739" data-name="Frame">
                  <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1740">
                    <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      ৳
                    </span>
                    <span className="leading-[21px]"><FlowText text="2,000" amount/></span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[140px]" data-node-id="213:1741" data-name="Frame">
                  <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="213:1742" data-name="Frame">
                    <div className="bg-[var(--color-bg-bkash,#e2136e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[26px]" data-node-id="213:1743" data-name="Frame">
                      <div className="relative shrink-0 size-[13px]" data-node-id="213:1744" data-name="Icon/phone">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1747" data-name="Frame">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1748"><FlowText text="&#xA;                        bKash&#xA;                      "/></p>
                      <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1749">
                        01712-345678
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-node-id="213:1750" data-name="Frame">
                  <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1751" data-name="Frame">
                    <div className="relative shrink-0 size-[6px]" data-node-id="213:1752" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-success,#15803d)] whitespace-nowrap" data-node-id="213:1753"><FlowText text="&#xA;                      Passed&#xA;                    "/></p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[100px]" data-node-id="213:1754" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1755"><FlowText text="&#xA;                    Today, 11:32 AM&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1756" data-name="Row · 1">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1757" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1758"><FlowText text="&#xA;                    Rakib Hasan&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1759"><FlowText text="&#xA;                    REQ-10579&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1760" data-name="Frame">
                  <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1761">
                    <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      ৳
                    </span>
                    <span className="leading-[21px]">3,300</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[140px]" data-node-id="213:1762" data-name="Frame">
                  <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="213:1763" data-name="Frame">
                    <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[26px]" data-node-id="213:1764" data-name="Frame">
                      <div className="relative shrink-0 size-[13px]" data-node-id="213:1765" data-name="Icon/bank">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBank}/>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1768" data-name="Frame">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1769"><FlowText text="&#xA;                        Bank&#xA;                      "/></p>
                      <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1770"><FlowText text="&#xA;                        DBBL ••••2290&#xA;                      "/></p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-node-id="213:1771" data-name="Frame">
                  <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1772" data-name="Frame">
                    <div className="relative shrink-0 size-[6px]" data-node-id="213:1773" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-success,#15803d)] whitespace-nowrap" data-node-id="213:1774"><FlowText text="&#xA;                      Passed&#xA;                    "/></p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[100px]" data-node-id="213:1775" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1776"><FlowText text="&#xA;                    Today, 9:04 AM&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1777" data-name="Row · 2">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1778" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1779"><FlowText text="&#xA;                    Anika Tabassum&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1780"><FlowText text="&#xA;                    REQ-10577&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1781" data-name="Frame">
                  <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1782">
                    <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      ৳
                    </span>
                    <span className="leading-[21px]">1,200</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[140px]" data-node-id="213:1783" data-name="Frame">
                  <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="213:1784" data-name="Frame">
                    <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[26px]" data-node-id="213:1785" data-name="Frame">
                      <div className="relative shrink-0 size-[13px]" data-node-id="213:1786" data-name="Icon/bank">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBank}/>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1789" data-name="Frame">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1790"><FlowText text="&#xA;                        Bank&#xA;                      "/></p>
                      <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1791"><FlowText text="&#xA;                        BRAC ••••0187&#xA;                      "/></p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-node-id="213:1792" data-name="Frame">
                  <div className="bg-[var(--color-bg-danger,#fdecec)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1793" data-name="Frame">
                    <div className="relative shrink-0 size-[6px]" data-node-id="213:1794" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1}/>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-danger,#c62828)] whitespace-nowrap" data-node-id="213:1795"><FlowText text="&#xA;                      Name mismatch&#xA;                    "/></p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[100px]" data-node-id="213:1796" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1797"><FlowText text="&#xA;                    Yesterday&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1798" data-name="Row · 3">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1799" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1800"><FlowText text="&#xA;                    Sabbir Rahman&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1801"><FlowText text="&#xA;                    REQ-10574&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1802" data-name="Frame">
                  <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1803">
                    <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      ৳
                    </span>
                    <span className="leading-[21px]">4,500</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[140px]" data-node-id="213:1804" data-name="Frame">
                  <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="213:1805" data-name="Frame">
                    <div className="bg-[var(--color-bg-bkash,#e2136e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[26px]" data-node-id="213:1806" data-name="Frame">
                      <div className="relative shrink-0 size-[13px]" data-node-id="213:1807" data-name="Icon/phone">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1810" data-name="Frame">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1811"><FlowText text="&#xA;                        bKash&#xA;                      "/></p>
                      <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1812">
                        01819-•••552
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-node-id="213:1813" data-name="Frame">
                  <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1814" data-name="Frame">
                    <div className="relative shrink-0 size-[6px]" data-node-id="213:1815" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-success,#15803d)] whitespace-nowrap" data-node-id="213:1816"><FlowText text="&#xA;                      Passed&#xA;                    "/></p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[100px]" data-node-id="213:1817" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1818"><FlowText text="&#xA;                    Yesterday&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1819" data-name="Row · 4">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1820" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1821"><FlowText text="&#xA;                    Mahin Chowdhury&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1822"><FlowText text="&#xA;                    REQ-10571&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1823" data-name="Frame">
                  <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1824">
                    <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      ৳
                    </span>
                    <span className="leading-[21px]">1,800</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[140px]" data-node-id="213:1825" data-name="Frame">
                  <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="213:1826" data-name="Frame">
                    <div className="bg-[var(--color-bg-bkash,#e2136e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[26px]" data-node-id="213:1827" data-name="Frame">
                      <div className="relative shrink-0 size-[13px]" data-node-id="213:1828" data-name="Icon/phone">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1831" data-name="Frame">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1832"><FlowText text="&#xA;                        bKash&#xA;                      "/></p>
                      <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1833">
                        01521-•••903
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-node-id="213:1834" data-name="Frame">
                  <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1835" data-name="Frame">
                    <div className="relative shrink-0 size-[6px]" data-node-id="213:1836" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-success,#15803d)] whitespace-nowrap" data-node-id="213:1837"><FlowText text="&#xA;                      Passed&#xA;                    "/></p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[100px]" data-node-id="213:1838" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1839"><FlowText text="&#xA;                    8 Dec&#xA;                  "/></p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex flex-col h-full items-start overflow-clip px-[24px] py-[22px] relative rounded-[16px] shrink-0 w-[420px]" data-node-id="213:1840" data-name="Request panel">
            <div className="content-stretch flex items-center overflow-clip pb-[14px] relative shrink-0 w-full" data-node-id="213:1841" data-name="Frame">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1842" data-name="Frame">
                <p className="font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase" data-node-id="213:1843"><FlowText text="&#xA;                  REQ-10582&#xA;                "/></p>
                <p className="font-extrabold leading-[0] relative shrink-0 text-[36px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.6px]" data-node-id="213:1844">
                  <span className="font-bold leading-[42px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                    ৳
                  </span>
                  <span className="leading-[42px]"><FlowText text="2,000" amount/></span>
                </p>
              </div>
              <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1845" data-name="Frame">
                <div className="relative shrink-0 size-[6px]" data-node-id="213:1846" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2}/>
                </div>
                <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-brand,#323d86)] whitespace-nowrap" data-node-id="213:1847"><FlowText text="&#xA;                  Approved&#xA;                "/></p>
              </div>
            </div>
            <div className="[word-break:break-word] border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center leading-[21px] overflow-clip py-[10px] relative shrink-0 text-[14px] w-full" data-node-id="213:1848" data-name="Frame">
              <p className="flex-[1_0_0] font-normal min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1849"><FlowText text="&#xA;                Ambassador&#xA;              "/></p>
              <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1850"><FlowText text="&#xA;                Nusrat Jahan&#xA;              " amount/></p>
            </div>
            <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center overflow-clip py-[10px] relative shrink-0 w-full" data-node-id="213:1851" data-name="Frame">
              <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1852"><FlowText text="&#xA;                Available balance&#xA;              "/></p>
              <p className="[word-break:break-word] font-semibold leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1853">
                <span className="font-bold leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  ৳
                </span>
                <span className="leading-[21px] text-[14px]">2,100</span>
              </p>
              <div className="relative shrink-0 size-[15px]" data-node-id="213:1854" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="[word-break:break-word] border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center leading-[21px] overflow-clip py-[10px] relative shrink-0 text-[14px] w-full" data-node-id="213:1856" data-name="Frame">
              <p className="flex-[1_0_0] font-normal min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1857"><FlowText text="&#xA;                Method&#xA;              "/></p>
              <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1858"><FlowText text="&#xA;                bKash · personal&#xA;              "/></p>
            </div>
            <div className="[word-break:break-word] border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center leading-[21px] overflow-clip py-[10px] relative shrink-0 text-[14px] w-full" data-node-id="213:1859" data-name="Frame">
              <p className="flex-[1_0_0] font-normal min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1860"><FlowText text="&#xA;                Account&#xA;              "/></p>
              <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1861">
                01712-345678
              </p>
            </div>
            <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center overflow-clip py-[10px] relative shrink-0 w-full" data-node-id="213:1862" data-name="Frame">
              <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1863"><FlowText text="&#xA;                Name on account&#xA;              "/></p>
              <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1864"><FlowText text="&#xA;                Nusrat Jahan&#xA;              " amount/></p>
              <div className="relative shrink-0 size-[15px]" data-node-id="213:1865" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center overflow-clip py-[10px] relative shrink-0 w-full" data-node-id="213:1867" data-name="Frame">
              <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1868"><FlowText text="&#xA;                Matches NID&#xA;              "/></p>
              <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1869"><FlowText text="&#xA;                Yes&#xA;              "/></p>
              <div className="relative shrink-0 size-[15px]" data-node-id="213:1870" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="[word-break:break-word] border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center overflow-clip py-[10px] relative shrink-0 w-full" data-node-id="213:1872" data-name="Frame">
              <p className="flex-[1_0_0] font-normal leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1873"><FlowText text="&#xA;                Paid before&#xA;              "/></p>
              <p className="font-semibold leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1874">
                <span className="font-bold leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  ৳
                </span>
                <span className="leading-[21px] text-[14px]"><FlowText text="1,500 · 1 payout"/></span>
              </p>
            </div>
            <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="213:1875" data-name="Frame"/>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1876" data-name="Frame">
              <div className="bg-[var(--color-icon-success,#15803d)] content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-w-px overflow-clip px-[18px] py-[12px] relative rounded-[12px]" data-node-id="213:1877" data-name="Button · Mark as paid">
                <div className="relative shrink-0 size-[16px]" data-node-id="213:1878" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck1}/>
                </div>
                <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap" data-node-id="213:1880"><FlowText text="&#xA;                  Mark as paid&#xA;                "/></p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[rgba(15,18,41,0.45)] h-[1024px] left-0 top-0 w-[1440px]" data-node-id="213:1881" data-name="Dim"/>
      <div className="absolute bg-[var(--color-bg-surface,white)] content-stretch flex flex-col gap-[16px] items-start left-[450px] overflow-clip px-[28px] py-[26px] rounded-[20px] shadow-[0px_24px_60px_0px_rgba(13,15,51,0.3)] top-[208px] w-[540px]" data-node-id="213:1882" data-name="Mark as paid">
        <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1883" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1884" data-name="Frame">
            <p className="font-extrabold leading-[28px] relative shrink-0 text-[22px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px]" data-node-id="213:1885"><FlowText text="&#xA;              Mark REQ-10582 as paid&#xA;            "/></p>
            <p className="font-normal leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1886">
              <span className="leading-[21px] text-[14px]"><FlowText text="Send "/></span>
              <span className="leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                ৳
              </span>
              <span className="leading-[21px] text-[14px]"><FlowText text="2,000 to Nusrat’s bKash first, then record it here." amount/></span>
            </p>
          </div>
          <div className="relative shrink-0 size-[20px]" data-node-id="213:1887" data-name="Icon/x">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
          </div>
        </div>
        <div className="bg-[var(--color-bg-subtle,#f3f0ec)] content-stretch flex gap-[12px] items-center overflow-clip px-[14px] py-[12px] relative rounded-[14px] shrink-0 w-full" data-node-id="213:1889" data-name="Frame">
          <div className="bg-[var(--color-bg-bkash,#e2136e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[36px]" data-node-id="213:1890" data-name="Frame">
            <div className="relative shrink-0 size-[16px]" data-node-id="213:1891" data-name="Icon/phone">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone1}/>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1894" data-name="Frame">
            <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1895"><FlowText text="&#xA;              bKash · 01712-345678&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1896"><FlowText text="&#xA;              Nusrat Jahan · personal account&#xA;            " amount/></p>
          </div>
          <div className="relative shrink-0 size-[16px]" data-node-id="213:1897" data-name="Icon/copy">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCopy}/>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1900" data-name="Frame">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="213:1901" data-name="Frame">
            <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1902"><FlowText text="&#xA;              Amount sent&#xA;            "/></p>
            <div className="bg-[var(--color-bg-subtle,#f3f0ec)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[8px] h-[46px] items-center overflow-clip pl-[14px] pr-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1903" data-name="Frame">
              <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[0] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1904"><FlowInput field="paymentAmount" label="Amount sent" initial="2000"/></p>
              <IconShieldCheck className="relative shrink-0 size-[16px]"/>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="213:1908" data-name="Frame">
            <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1909"><FlowText text="&#xA;              Sent from&#xA;            "/></p>
            <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[8px] h-[46px] items-center overflow-clip pl-[14px] pr-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1910" data-name="Frame">
              <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1911"><FlowInput field="paymentSender" label="Sent from" initial="Varsity bKash ••210"/></p>
              <IconChevronDown className="relative shrink-0 size-[16px]"/>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1914" data-name="Frame">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="213:1915" data-name="Frame">
            <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1916"><FlowText text="&#xA;              bKash TrxID&#xA;            "/></p>
            <div className="bg-[var(--color-bg-surface,white)] border-[1.5px] border-[var(--color-border-brand,#3e4a9c)] border-solid content-stretch flex h-[46px] items-center overflow-clip pl-[14px] pr-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1917" data-name="Frame">
              <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1918"><FlowInput field="paymentReference" label="bKash transaction reference" initial="9KX4A2B7QH"/></p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="213:1919" data-name="Frame">
            <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1920"><FlowText text="&#xA;              Sent on&#xA;            "/></p>
            <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[8px] h-[46px] items-center overflow-clip pl-[14px] pr-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1921" data-name="Frame">
              <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1922"><FlowInput field="paymentDate" label="Payment date" initial="2026-12-10T16:05"/></p>
              <IconCalendar className="relative shrink-0 size-[16px]"/>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1926" data-name="Frame">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1927"><FlowText text="&#xA;            Receipt screenshot&#xA;          "/></p>
          <div className="border border-[var(--color-border-default,#e5e2eb)] border-dashed content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[14px] py-[10px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1928" data-name="Frame">
            <div className="bg-[var(--color-bg-brand-tint,#e6e8f4)] content-stretch flex h-[44px] items-center justify-center overflow-clip relative rounded-[6px] shrink-0 w-[36px]" data-node-id="213:1929" data-name="Frame">
              <div className="relative shrink-0 size-[16px]" data-node-id="213:1930" data-name="Icon/file-alert">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconFileAlert}/>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1933" data-name="Frame">
              <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1934"><FlowText text="&#xA;                bkash_receipt_REQ-10582.png&#xA;              "/></p>
              <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-success,#15803d)]" data-node-id="213:1935"><FlowText text="&#xA;                412 KB · uploaded&#xA;              "/></p>
            </div>
            <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-brand,#323d86)] whitespace-nowrap" data-node-id="213:1936"><FlowText text="&#xA;              Replace&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1937" data-name="Frame">
          <p className="[word-break:break-word] font-medium leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1938"><FlowText text="&#xA;            Internal note (optional)&#xA;          "/></p>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex h-[46px] items-center overflow-clip pl-[14px] pr-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1939" data-name="Frame">
            <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1940"><FlowInput field="paymentNote" label="Internal note" initial="Sent from merchant app, confirmed by SMS"/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[10px] items-center overflow-clip pt-[4px] relative shrink-0 w-full" data-node-id="213:1941" data-name="Frame">
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip relative" data-node-id="213:1942" data-name="Frame">
            <IconBell className="relative shrink-0 size-[14px]"/>
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1946"><FlowText text="&#xA;              Nusrat gets the TrxID and receipt&#xA;            "/></p>
          </div>
          <a className="border border-[var(--color-border-strong,#c9c6d4)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip px-[18px] py-[12px] relative rounded-[12px] shrink-0" data-node-id="213:1947" data-name="Button · Cancel">
            <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)] text-left whitespace-nowrap" data-node-id="213:1948"><FlowText text="&#xA;              Cancel&#xA;            "/></p>
          </a>
          <a className="bg-[var(--color-icon-success,#15803d)] content-stretch cursor-pointer flex gap-[8px] items-center justify-center overflow-clip px-[18px] py-[12px] relative rounded-[12px] shrink-0" data-node-id="213:1949" data-name="Button · Confirm payment sent">
            <div className="relative shrink-0 size-[16px]" data-node-id="213:1950" data-name="Icon/check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck1}/>
            </div>
            <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="213:1952"><FlowText text="&#xA;              Confirm payment sent&#xA;            "/></p>
          </a>
        </div>
      </div>
    </div>);
}
