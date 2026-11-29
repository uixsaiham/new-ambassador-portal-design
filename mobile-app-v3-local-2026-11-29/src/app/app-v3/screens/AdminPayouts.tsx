import { FlowText } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconSearch = "/app/v3/assets/7ea34305-acaa-4f3a-84b2-70f39ed36f2f.svg";
const imgMark = "/app/v3/assets/8d835a1e-3764-41d3-b0d7-08ec8c883336.svg";
const imgIconHome = "/app/v3/assets/8657aed4-6eee-48b8-8e84-a82a39691fdc.svg";
const imgIconShieldCheck = "/app/v3/assets/ed47a19d-ca3f-4709-a459-c7356324876e.svg";
const imgIconWallet = "/app/v3/assets/f45724dd-f28d-4533-a4ff-f0b056aea3c5.svg";
const imgIconUsers = "/app/v3/assets/fc3fc1b1-2a4b-40b3-988a-301552c4600f.svg";
const imgIconMegaphone = "/app/v3/assets/fd5befcb-7ac5-4f1b-8847-7acaee31065d.svg";
const imgIconSettings = "/app/v3/assets/b1e6ac26-abf1-413b-b319-069b22e98b8c.svg";
const imgIconBell = "/app/v3/assets/3ba985a4-8d83-48a5-a722-130afae397d9.svg";
const imgIconPhone = "/app/v3/assets/20059be7-c7a4-4ac8-ba8b-7f2a664d1588.svg";
const imgEllipse = "/app/v3/assets/9eab1ca0-f4e6-486f-8329-d704fc9c2100.svg";
const imgIconBank = "/app/v3/assets/7f03311e-52cc-4603-91f6-39ebc0fa33b6.svg";
const imgEllipse1 = "/app/v3/assets/7fd1e47a-37c2-452a-b6f3-fcef8dffb443.svg";
const imgEllipse2 = "/app/v3/assets/d94ae627-e847-400f-91de-15f81be099c9.svg";
const imgIconCheck = "/app/v3/assets/abe9f9af-2d55-4839-84db-f84301a180c6.svg";
const imgIconX = "/app/v3/assets/ccf66f5b-1b59-4b2f-ae92-8e959d577464.svg";
const imgIconCheck1 = "/app/v3/assets/ccbcbd5a-a43b-474e-aff5-c37f62d16902.svg";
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
export default function AdminPayoutRequests() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] content-stretch flex items-start relative size-full" data-node-id="213:1357" data-name="Admin · Payout requests">
      <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex flex-col gap-[4px] h-[1024px] items-start overflow-clip px-[16px] py-[24px] relative shrink-0 w-[248px]" data-node-id="213:1358" data-name="Admin sidebar">
        <Logo className="content-stretch flex gap-[14px] items-center relative shrink-0"/>
        <div className="content-stretch flex items-start overflow-clip pb-[22px] pt-[10px] relative shrink-0" data-node-id="213:1367" data-name="Frame">
          <div className="bg-[rgba(255,255,255,0.12)] content-stretch flex items-start overflow-clip px-[8px] py-[3px] relative rounded-[6px] shrink-0" data-node-id="213:1368" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[14px] relative shrink-0 text-[11px] text-white tracking-[0.6px] uppercase whitespace-nowrap" data-node-id="213:1369"><FlowText text="&#xA;              ADMIN&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1370" data-name="Nav · Overview">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1371" data-name="Icon/home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconHome}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1373"><FlowText text="&#xA;            Overview&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1374" data-name="Nav · Lead verification">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1375" data-name="Icon/shield-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconShieldCheck}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1378"><FlowText text="&#xA;            Lead verification&#xA;          "/></p>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="213:1379" data-name="Frame">
            <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="213:1380">
              14
            </p>
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0.14)] content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1381" data-name="Nav · Payout requests">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1382" data-name="Icon/wallet">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-white" data-node-id="213:1386"><FlowText text="&#xA;            Payout requests&#xA;          "/></p>
          <div className="bg-[var(--color-bg-accent,#ea6d28)] content-stretch flex items-start overflow-clip px-[8px] py-[2px] relative rounded-[999px] shrink-0" data-node-id="213:1387" data-name="Frame">
            <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="213:1388">
              6
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1389" data-name="Nav · Ambassadors">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1390" data-name="Icon/users">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUsers}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1395"><FlowText text="&#xA;            Ambassadors&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1396" data-name="Nav · Campaigns">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1397" data-name="Icon/megaphone">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMegaphone}/>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1401"><FlowText text="&#xA;            Campaigns&#xA;          "/></p>
        </div>
        <div className="content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[11px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1402" data-name="Nav · Settings">
          <div className="relative shrink-0 size-[18px]" data-node-id="213:1403" data-name="Icon/settings">
            <div className="absolute inset-[-0.69%]">
              <img alt="" className="block max-w-none size-full" src={imgIconSettings}/>
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[#bfc7eb] text-[14px]" data-node-id="213:1406"><FlowText text="&#xA;            Settings&#xA;          "/></p>
        </div>
        <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="213:1407" data-name="Frame"/>
        <div className="bg-[rgba(255,255,255,0.08)] content-stretch flex gap-[10px] items-center overflow-clip pl-[10px] py-[10px] relative rounded-[12px] shrink-0 w-full" data-node-id="213:1408" data-name="Frame">
          <div className="bg-[var(--color-bg-accent,#ea6d28)] content-stretch flex items-center justify-center overflow-clip relative rounded-[17px] shrink-0 size-[34px]" data-node-id="213:1409" data-name="Frame">
            <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="213:1410"><FlowText text="&#xA;              FA&#xA;            "/></p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1411" data-name="Frame">
            <p className="font-bold leading-[18px] relative shrink-0 text-[13px] text-white" data-node-id="213:1412"><FlowText text="&#xA;              Farzana Akter&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[#bfc7eb] text-[12px]" data-node-id="213:1413"><FlowText text="Finance & verification"/></p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] h-full items-start min-w-px overflow-clip px-[36px] py-[28px] relative" data-node-id="213:1414" data-name="Main">
        <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="213:1415" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1416" data-name="Frame">
            <p className="font-extrabold leading-[36px] relative shrink-0 text-[30px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.4px]" data-node-id="213:1417"><FlowText text="&#xA;              Payout requests&#xA;            "/></p>
            <p className="font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1418"><FlowText text="&#xA;              Review, approve, then send money manually by bKash or bank.&#xA;            "/></p>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[8px] h-[44px] items-center overflow-clip px-[14px] relative rounded-[12px] shrink-0 w-[300px]" data-node-id="213:1419" data-name="Frame">
            <IconSearch className="relative shrink-0 size-[16px]"/>
            <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1423"><FlowText text="&#xA;              Search name, phone or ID&#xA;            "/></p>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="213:1424" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="213:1425" data-name="Icon/bell">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBell}/>
            </div>
          </div>
        </div>
        <div className="border-[var(--color-border-default,#e5e2eb)] border-b border-solid content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1428" data-name="Tabs">
          <div className="border-[var(--color-bg-brand,#283270)] border-b-2 border-solid content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1429" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1430"><FlowText text="&#xA;              Pending review&#xA;            "/></p>
            <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1431" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap" data-node-id="213:1432">
                6
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1433" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1434"><FlowText text="&#xA;              Approved · to pay&#xA;            "/></p>
            <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1435" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1436">
                4
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1437" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1438"><FlowText text="&#xA;              Paid&#xA;            "/></p>
            <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1439" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1440">
                318
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[6px] items-center overflow-clip pb-[12px] relative shrink-0" data-node-id="213:1441" data-name="Frame">
            <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="213:1442"><FlowText text="&#xA;              Declined&#xA;            "/></p>
            <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[999px] shrink-0" data-node-id="213:1443" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1444">
                9
              </p>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex items-start overflow-clip relative rounded-[16px] shrink-0 w-full whitespace-nowrap" data-node-id="213:1445" data-name="Summary">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip px-[22px] py-[16px] relative" data-node-id="213:1446" data-name="Frame">
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1447"><FlowText text="&#xA;              Waiting for review&#xA;            "/></p>
            <p className="font-extrabold leading-[0] relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px]" data-node-id="213:1448">
              <span className="font-bold leading-[30px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                ৳
              </span>
              <span className="leading-[30px]">14,600</span>
            </p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1449"><FlowText text="&#xA;              6 requests&#xA;            "/></p>
          </div>
          <div className="border-[var(--color-border-default,#e5e2eb)] border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip px-[22px] py-[16px] relative" data-node-id="213:1450" data-name="Frame">
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1451"><FlowText text="&#xA;              Approved, not yet sent&#xA;            "/></p>
            <p className="font-extrabold leading-[0] relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px]" data-node-id="213:1452">
              <span className="font-bold leading-[30px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                ৳
              </span>
              <span className="leading-[30px]">9,300</span>
            </p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1453"><FlowText text="&#xA;              4 · oldest 1 day&#xA;            "/></p>
          </div>
          <div className="border-[var(--color-border-default,#e5e2eb)] border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip px-[22px] py-[16px] relative" data-node-id="213:1454" data-name="Frame">
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1455"><FlowText text="&#xA;              Paid this month&#xA;            "/></p>
            <p className="font-extrabold leading-[0] relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px]" data-node-id="213:1456">
              <span className="font-bold leading-[30px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                ৳
              </span>
              <span className="leading-[30px]">96,400</span>
            </p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1457"><FlowText text="&#xA;              118 payouts&#xA;            "/></p>
          </div>
          <div className="border-[var(--color-border-default,#e5e2eb)] border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip px-[22px] py-[16px] relative" data-node-id="213:1458" data-name="Frame">
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1459"><FlowText text="&#xA;              Avg. time to pay&#xA;            "/></p>
            <p className="font-extrabold leading-[30px] relative shrink-0 text-[24px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px]" data-node-id="213:1460"><FlowText text="&#xA;              19 h&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1461"><FlowText text="&#xA;              target under 48 h&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-start min-h-px overflow-clip relative w-full" data-node-id="213:1462" data-name="Frame">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="213:1463" data-name="Frame">
            <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="213:1464" data-name="Table">
              <div className="[word-break:break-word] bg-[var(--color-bg-subtle,#f3f0ec)] content-stretch flex font-semibold gap-[12px] items-start leading-[14px] overflow-clip px-[18px] py-[12px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase w-full" data-node-id="213:1465" data-name="Frame">
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="213:1466"><FlowText text="&#xA;                  REQUEST&#xA;                "/></p>
                <p className="relative shrink-0 w-[80px]" data-node-id="213:1467"><FlowText text="&#xA;                  AMOUNT&#xA;                "/></p>
                <p className="relative shrink-0 w-[140px]" data-node-id="213:1468"><FlowText text="&#xA;                  METHOD&#xA;                "/></p>
                <p className="relative shrink-0 w-[120px]" data-node-id="213:1469"><FlowText text="&#xA;                  CHECKS&#xA;                "/></p>
                <p className="relative shrink-0 w-[100px]" data-node-id="213:1470"><FlowText text="&#xA;                  REQUESTED&#xA;                "/></p>
              </div>
              <div className="bg-[var(--color-bg-brand-tint,rgba(230,232,244,0.45))] border-[var(--color-bg-brand,#283270)] border-l-3 border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1471" data-name="Row · 0">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1472" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1473"><FlowText text="&#xA;                    Nusrat Jahan&#xA;                  " amount/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1474"><FlowText text="&#xA;                    REQ-10582&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1475" data-name="Frame">
                  <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1476">
                    <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      ৳
                    </span>
                    <span className="leading-[21px]"><FlowText text="2,000" amount/></span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[140px]" data-node-id="213:1477" data-name="Frame">
                  <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="213:1478" data-name="Frame">
                    <div className="bg-[var(--color-bg-bkash,#e2136e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[26px]" data-node-id="213:1479" data-name="Frame">
                      <div className="relative shrink-0 size-[13px]" data-node-id="213:1480" data-name="Icon/phone">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1483" data-name="Frame">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1484"><FlowText text="&#xA;                        bKash&#xA;                      "/></p>
                      <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1485">
                        01712-345678
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-node-id="213:1486" data-name="Frame">
                  <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1487" data-name="Frame">
                    <div className="relative shrink-0 size-[6px]" data-node-id="213:1488" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-success,#15803d)] whitespace-nowrap" data-node-id="213:1489"><FlowText text="&#xA;                      Passed&#xA;                    "/></p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[100px]" data-node-id="213:1490" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1491"><FlowText text="&#xA;                    Today, 11:32 AM&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1492" data-name="Row · 1">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1493" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1494"><FlowText text="&#xA;                    Rakib Hasan&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1495"><FlowText text="&#xA;                    REQ-10579&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1496" data-name="Frame">
                  <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1497">
                    <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      ৳
                    </span>
                    <span className="leading-[21px]">3,300</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[140px]" data-node-id="213:1498" data-name="Frame">
                  <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="213:1499" data-name="Frame">
                    <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[26px]" data-node-id="213:1500" data-name="Frame">
                      <div className="relative shrink-0 size-[13px]" data-node-id="213:1501" data-name="Icon/bank">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBank}/>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1504" data-name="Frame">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1505"><FlowText text="&#xA;                        Bank&#xA;                      "/></p>
                      <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1506"><FlowText text="&#xA;                        DBBL ••••2290&#xA;                      "/></p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-node-id="213:1507" data-name="Frame">
                  <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1508" data-name="Frame">
                    <div className="relative shrink-0 size-[6px]" data-node-id="213:1509" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-success,#15803d)] whitespace-nowrap" data-node-id="213:1510"><FlowText text="&#xA;                      Passed&#xA;                    "/></p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[100px]" data-node-id="213:1511" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1512"><FlowText text="&#xA;                    Today, 9:04 AM&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1513" data-name="Row · 2">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1514" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1515"><FlowText text="&#xA;                    Anika Tabassum&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1516"><FlowText text="&#xA;                    REQ-10577&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1517" data-name="Frame">
                  <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1518">
                    <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      ৳
                    </span>
                    <span className="leading-[21px]">1,200</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[140px]" data-node-id="213:1519" data-name="Frame">
                  <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="213:1520" data-name="Frame">
                    <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[26px]" data-node-id="213:1521" data-name="Frame">
                      <div className="relative shrink-0 size-[13px]" data-node-id="213:1522" data-name="Icon/bank">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBank}/>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1525" data-name="Frame">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1526"><FlowText text="&#xA;                        Bank&#xA;                      "/></p>
                      <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1527"><FlowText text="&#xA;                        BRAC ••••0187&#xA;                      "/></p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-node-id="213:1528" data-name="Frame">
                  <div className="bg-[var(--color-bg-danger,#fdecec)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1529" data-name="Frame">
                    <div className="relative shrink-0 size-[6px]" data-node-id="213:1530" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1}/>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-danger,#c62828)] whitespace-nowrap" data-node-id="213:1531"><FlowText text="&#xA;                      Name mismatch&#xA;                    "/></p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[100px]" data-node-id="213:1532" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1533"><FlowText text="&#xA;                    Yesterday&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1534" data-name="Row · 3">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1535" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1536"><FlowText text="&#xA;                    Sabbir Rahman&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1537"><FlowText text="&#xA;                    REQ-10574&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1538" data-name="Frame">
                  <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1539">
                    <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      ৳
                    </span>
                    <span className="leading-[21px]">4,500</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[140px]" data-node-id="213:1540" data-name="Frame">
                  <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="213:1541" data-name="Frame">
                    <div className="bg-[var(--color-bg-bkash,#e2136e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[26px]" data-node-id="213:1542" data-name="Frame">
                      <div className="relative shrink-0 size-[13px]" data-node-id="213:1543" data-name="Icon/phone">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1546" data-name="Frame">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1547"><FlowText text="&#xA;                        bKash&#xA;                      "/></p>
                      <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1548">
                        01819-•••552
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-node-id="213:1549" data-name="Frame">
                  <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1550" data-name="Frame">
                    <div className="relative shrink-0 size-[6px]" data-node-id="213:1551" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-success,#15803d)] whitespace-nowrap" data-node-id="213:1552"><FlowText text="&#xA;                      Passed&#xA;                    "/></p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[100px]" data-node-id="213:1553" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1554"><FlowText text="&#xA;                    Yesterday&#xA;                  "/></p>
                </div>
              </div>
              <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[12px] items-center overflow-clip px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="213:1555" data-name="Row · 4">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1556" data-name="Frame">
                  <p className="font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1557"><FlowText text="&#xA;                    Mahin Chowdhury&#xA;                  "/></p>
                  <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1558"><FlowText text="&#xA;                    REQ-10571&#xA;                  "/></p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[80px]" data-node-id="213:1559" data-name="Frame">
                  <p className="[word-break:break-word] font-extrabold leading-[0] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1560">
                    <span className="font-bold leading-[21px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      ৳
                    </span>
                    <span className="leading-[21px]">1,800</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[140px]" data-node-id="213:1561" data-name="Frame">
                  <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="213:1562" data-name="Frame">
                    <div className="bg-[var(--color-bg-bkash,#e2136e)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7px] shrink-0 size-[26px]" data-node-id="213:1563" data-name="Frame">
                      <div className="relative shrink-0 size-[13px]" data-node-id="213:1564" data-name="Icon/phone">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone}/>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="213:1567" data-name="Frame">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="213:1568"><FlowText text="&#xA;                        bKash&#xA;                      "/></p>
                      <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="213:1569">
                        01521-•••903
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[120px]" data-node-id="213:1570" data-name="Frame">
                  <div className="bg-[var(--color-bg-success,#e8f6ee)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1571" data-name="Frame">
                    <div className="relative shrink-0 size-[6px]" data-node-id="213:1572" data-name="Ellipse">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse}/>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-success,#15803d)] whitespace-nowrap" data-node-id="213:1573"><FlowText text="&#xA;                      Passed&#xA;                    "/></p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[100px]" data-node-id="213:1574" data-name="Frame">
                  <p className="[word-break:break-word] font-normal leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="213:1575"><FlowText text="&#xA;                    8 Dec&#xA;                  "/></p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex flex-col h-full items-start overflow-clip px-[24px] py-[22px] relative rounded-[16px] shrink-0 w-[420px]" data-node-id="213:1576" data-name="Request panel">
            <div className="content-stretch flex items-center overflow-clip pb-[14px] relative shrink-0 w-full" data-node-id="213:1577" data-name="Frame">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="213:1578" data-name="Frame">
                <p className="font-semibold leading-[14px] relative shrink-0 text-[11px] text-[color:var(--color-text-tertiary,#9895aa)] tracking-[0.6px] uppercase" data-node-id="213:1579"><FlowText text="&#xA;                  REQ-10582&#xA;                "/></p>
                <p className="font-extrabold leading-[0] relative shrink-0 text-[36px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.6px]" data-node-id="213:1580">
                  <span className="font-bold leading-[42px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                    ৳
                  </span>
                  <span className="leading-[42px]"><FlowText text="2,000" amount/></span>
                </p>
              </div>
              <div className="bg-[var(--color-bg-accent-soft,#fef2ea)] content-stretch flex gap-[6px] items-center overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="213:1581" data-name="Frame">
                <div className="relative shrink-0 size-[6px]" data-node-id="213:1582" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2}/>
                </div>
                <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-accent,#c4531a)] whitespace-nowrap" data-node-id="213:1583"><FlowText text="&#xA;                  Pending review&#xA;                "/></p>
              </div>
            </div>
            <div className="[word-break:break-word] border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center leading-[21px] overflow-clip py-[10px] relative shrink-0 text-[14px] w-full" data-node-id="213:1584" data-name="Frame">
              <p className="flex-[1_0_0] font-normal min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1585"><FlowText text="&#xA;                Ambassador&#xA;              "/></p>
              <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1586"><FlowText text="&#xA;                Nusrat Jahan&#xA;              " amount/></p>
            </div>
            <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center overflow-clip py-[10px] relative shrink-0 w-full" data-node-id="213:1587" data-name="Frame">
              <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1588"><FlowText text="&#xA;                Available balance&#xA;              "/></p>
              <p className="[word-break:break-word] font-semibold leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1589">
                <span className="font-bold leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  ৳
                </span>
                <span className="leading-[21px] text-[14px]">2,100</span>
              </p>
              <div className="relative shrink-0 size-[15px]" data-node-id="213:1590" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="[word-break:break-word] border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center leading-[21px] overflow-clip py-[10px] relative shrink-0 text-[14px] w-full" data-node-id="213:1592" data-name="Frame">
              <p className="flex-[1_0_0] font-normal min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1593"><FlowText text="&#xA;                Method&#xA;              "/></p>
              <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1594"><FlowText text="&#xA;                bKash · personal&#xA;              "/></p>
            </div>
            <div className="[word-break:break-word] border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center leading-[21px] overflow-clip py-[10px] relative shrink-0 text-[14px] w-full" data-node-id="213:1595" data-name="Frame">
              <p className="flex-[1_0_0] font-normal min-w-px relative text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1596"><FlowText text="&#xA;                Account&#xA;              "/></p>
              <p className="font-semibold relative shrink-0 text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1597">
                01712-345678
              </p>
            </div>
            <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center overflow-clip py-[10px] relative shrink-0 w-full" data-node-id="213:1598" data-name="Frame">
              <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1599"><FlowText text="&#xA;                Name on account&#xA;              "/></p>
              <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1600"><FlowText text="&#xA;                Nusrat Jahan&#xA;              " amount/></p>
              <div className="relative shrink-0 size-[15px]" data-node-id="213:1601" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center overflow-clip py-[10px] relative shrink-0 w-full" data-node-id="213:1603" data-name="Frame">
              <p className="[word-break:break-word] flex-[1_0_0] font-normal leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1604"><FlowText text="&#xA;                Matches NID&#xA;              "/></p>
              <p className="[word-break:break-word] font-semibold leading-[21px] relative shrink-0 text-[14px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1605"><FlowText text="&#xA;                Yes&#xA;              "/></p>
              <div className="relative shrink-0 size-[15px]" data-node-id="213:1606" data-name="Icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck}/>
              </div>
            </div>
            <div className="[word-break:break-word] border-[var(--color-border-default,#e5e2eb)] border-solid border-t content-stretch flex gap-[8px] items-center overflow-clip py-[10px] relative shrink-0 w-full" data-node-id="213:1608" data-name="Frame">
              <p className="flex-[1_0_0] font-normal leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="213:1609"><FlowText text="&#xA;                Paid before&#xA;              "/></p>
              <p className="font-semibold leading-[0] relative shrink-0 text-[0px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="213:1610">
                <span className="font-bold leading-[21px] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  ৳
                </span>
                <span className="leading-[21px] text-[14px]"><FlowText text="1,500 · 1 payout"/></span>
              </p>
            </div>
            <div className="flex-[1_0_0] min-h-px relative w-[10px]" data-node-id="213:1611" data-name="Frame"/>
            <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="213:1612" data-name="Frame">
              <div className="border border-[var(--color-border-danger,#c62828)] border-solid content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[18px] py-[12px] relative rounded-[12px] shrink-0" data-node-id="213:1613" data-name="Button · Decline">
                <div className="relative shrink-0 size-[16px]" data-node-id="213:1614" data-name="Icon/x">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
                </div>
                <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-danger,#c62828)] whitespace-nowrap" data-node-id="213:1616"><FlowText text="&#xA;                  Decline&#xA;                "/></p>
              </div>
              <a className="bg-[var(--color-bg-brand,#283270)] content-stretch cursor-pointer flex flex-[1_0_0] gap-[8px] items-center justify-center min-w-px overflow-clip px-[18px] py-[12px] relative rounded-[12px]" data-node-id="213:1617" data-name="Button · Approve ৳2,000">
                <div className="relative shrink-0 size-[16px]" data-node-id="213:1618" data-name="Icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck1}/>
                </div>
                <p className="[word-break:break-word] font-bold leading-[0] relative shrink-0 text-[13px] text-[color:var(--color-text-inverse,white)] text-left whitespace-nowrap" data-node-id="213:1620">
                  <span className="leading-[18px]"><FlowText text="Approve "/></span>
                  <span className="leading-[18px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                    ৳
                  </span>
                  <span className="leading-[18px]"><FlowText text="2,000" amount/></span>
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
