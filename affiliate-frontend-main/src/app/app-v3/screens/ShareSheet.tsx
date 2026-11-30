import { FlowText } from "../flow-runtime";
import { FlowMessage } from "../flow-runtime";
/* Editable Figma screen. Interaction is supplied by the app-v3 flow shell. */
const imgIconEdit = "/app/v3/assets/19368db0-0543-484f-b514-616e6a3843fb.svg";
const imgIconLink = "/app/v3/assets/2f76ec14-1a6a-4961-87a6-33bb5fc1e04e.svg";
const imgWiFi = "/app/v3/assets/1b71f82d-77bc-4c63-8140-c5908d9017f0.svg";
const imgRectangle = "/app/v3/assets/fb08dc3f-3588-418d-8ad3-d7f088494527.png";
const imgIconX = "/app/v3/assets/edd79c9b-4be2-4033-90f9-413b9d892a6e.svg";
const imgIconCopy = "/app/v3/assets/1b720cbe-9708-4728-8aca-38bb78172efe.svg";
const imgIconWhatsapp = "/app/v3/assets/6e22b9f2-180e-4e59-b708-7e1f70d5adde.svg";
const imgIconMessenger = "/app/v3/assets/d915f931-818d-433c-9ed8-b13923cc766c.svg";
const imgIconQr = "/app/v3/assets/858aae1b-6729-4276-8f94-91190ce2f8ca.svg";
const imgIconSend = "/app/v3/assets/4f1d45ae-bcd3-427d-b54e-2623926fc1e4.svg";
function IconEdit({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:166" data-name="Icon/edit">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconEdit}/>
    </div>);
}
function IconLink({ className }: {
    className?: string;
}) {
    return (<div className={className || "relative size-[24px]"} data-node-id="4:50" data-name="Icon/link">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLink}/>
    </div>);
}
type StatusBarProps = {
    className?: string;
    theme?: "Dark";
};
function StatusBar({ className, theme = "Dark" }: StatusBarProps) {
    return (<div className={className || "content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative w-[402px]"} data-node-id="109:595">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px overflow-clip relative" data-node-id="109:596" data-name="Left">
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-white tracking-[-0.17px] whitespace-nowrap" data-node-id="109:597" data-ui-type="h3">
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
export default function ShareSheet() {
    return (<div className="bg-[var(--color-bg-page,#faf8f6)] relative size-full" data-node-id="179:778" data-name="Share sheet">
      <div className="absolute h-[844px] left-0 top-0 w-[390px]" data-node-id="179:779" data-name="Rectangle">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle}/>
      </div>
      <StatusBar className="absolute content-stretch flex h-[54px] items-center left-0 pt-[2px] px-[16px] top-0 w-[390px]"/>
      <button className="absolute bg-[rgba(15,18,41,0.55)] block cursor-pointer h-[844px] left-0 top-0 w-[390px]" data-node-id="179:798" data-name="Dim"/>
      <div className="absolute bg-[var(--color-bg-page,#faf8f6)] content-stretch flex flex-col gap-[20px] items-start left-0 overflow-clip pb-[44px] pt-[10px] px-[20px] rounded-tl-[28px] rounded-tr-[28px] top-[350px] w-[390px]" data-node-id="179:799" data-name="Sheet">
        <div className="content-stretch flex items-start justify-center overflow-clip relative shrink-0 w-full" data-node-id="179:800" data-name="Frame">
          <div className="bg-[var(--color-border-strong,#c9c6d4)] h-[5px] relative rounded-[3px] shrink-0 w-[36px]" data-node-id="179:801" data-name="Rectangle"/>
        </div>
        <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="179:802" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative whitespace-nowrap" data-node-id="179:803" data-name="Frame">
            <p className="font-extrabold leading-[26px] relative shrink-0 text-[20px] text-[color:var(--color-text-primary,#1a1832)] tracking-[-0.2px]" data-node-id="179:804" data-ui-type="h2"><FlowText text="&#xA;              Share this campaign&#xA;            "/></p>
            <p className="font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)]" data-node-id="179:805" data-ui-type="caption"><FlowText text="&#xA;              Northbridge · 50% tuition scholarship&#xA;            "/></p>
          </div>
          <button className="border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[18px] shrink-0 size-[36px]" data-node-id="179:806" data-name="Close">
            <div className="relative shrink-0 size-[16px]" data-node-id="179:807" data-name="Icon/x">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX}/>
            </div>
          </button>
        </div>
        <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex gap-[10px] items-center overflow-clip pl-[16px] pr-[6px] py-[6px] relative rounded-[999px] shrink-0 w-full" data-node-id="179:809" data-name="Link">
          <IconLink className="relative shrink-0 size-[16px]"/>
          <p className="[word-break:break-word] flex-[1_0_0] font-semibold leading-[21px] min-w-px relative text-[14px] text-[color:var(--color-text-primary,#1a1832)]" data-node-id="179:813" data-ui-type="body-strong"><FlowText text="&#xA;            va.link/nusrat24/nb&#xA;          "/></p>
          <div className="bg-[var(--color-bg-brand,#283270)] content-stretch flex gap-[8px] items-center justify-center overflow-clip pl-[14px] pr-[16px] py-[10px] relative rounded-[999px] shrink-0" data-node-id="179:814" data-name="Button · Copy" data-ui-button="secondary">
            <div className="relative shrink-0 size-[16px]" data-node-id="179:815" data-name="Icon/copy">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCopy}/>
            </div>
            <p className="[word-break:break-word] font-bold leading-[18px] relative shrink-0 text-[13px] text-[color:var(--color-text-inverse,white)] whitespace-nowrap" data-node-id="179:818" data-ui-type="label"><FlowText text="&#xA;              Copy&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="179:819" data-name="Frame">
          <p className="[word-break:break-word] flex-[1_0_0] font-medium leading-[18px] min-w-px relative text-[13px] text-[color:var(--color-text-secondary,#6b6882)]" data-node-id="179:820" data-ui-type="label"><FlowText text="&#xA;            Message&#xA;          "/></p>
          <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex gap-[2px] items-start overflow-clip p-[3px] relative rounded-[999px] shrink-0" data-node-id="179:821" data-name="Language">
            <div className="bg-[var(--color-bg-surface,white)] content-stretch flex items-start overflow-clip px-[12px] py-[5px] relative rounded-[999px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.08)] shrink-0" data-node-id="179:822" data-name="Frame">
              <p className="[word-break:break-word] font-bold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-primary,#1a1832)] whitespace-nowrap" data-node-id="179:823" style={{ fontVariationSettings: '"wdth" 100' }} data-ui-type="caption">
                বাংলা
              </p>
            </div>
            <div className="content-stretch flex items-start overflow-clip px-[12px] py-[5px] relative rounded-[999px] shrink-0" data-node-id="179:824" data-name="Frame">
              <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="179:825" data-ui-type="caption"><FlowText text="&#xA;                English&#xA;              "/></p>
            </div>
          </div>
        </div>
        <div className="bg-[var(--color-bg-surface,white)] border border-[var(--color-border-default,#e5e2eb)] border-solid content-stretch flex flex-col gap-[8px] items-start overflow-clip px-[16px] py-[14px] relative rounded-[18px] shrink-0 w-full" data-node-id="179:826" data-name="Message">
          <FlowMessage />
          <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="179:828" data-name="Frame">
            <IconEdit className="relative shrink-0 size-[13px]"/>
            <p className="[word-break:break-word] font-normal leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-tertiary,#9895aa)] whitespace-nowrap" data-node-id="179:832" data-ui-type="caption"><FlowText text="&#xA;              Tap to edit&#xA;            "/></p>
          </div>
        </div>
        <div className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="179:833" data-name="Channels">
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="179:834" data-name="Channel · WhatsApp">
            <div className="bg-[var(--color-text-success,#15803d)] content-stretch flex items-center justify-center overflow-clip relative rounded-[29px] shrink-0 size-[58px]" data-node-id="179:835" data-name="Frame">
              <div className="relative shrink-0 size-[24px]" data-node-id="179:836" data-name="Icon/whatsapp">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWhatsapp}/>
              </div>
            </div>
            <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="179:839" data-ui-type="caption"><FlowText text="&#xA;              WhatsApp&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="179:840" data-name="Channel · Messenger">
            <div className="bg-[var(--color-text-info,#1f57d6)] content-stretch flex items-center justify-center overflow-clip relative rounded-[29px] shrink-0 size-[58px]" data-node-id="179:841" data-name="Frame">
              <div className="relative shrink-0 size-[24px]" data-node-id="179:842" data-name="Icon/messenger">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMessenger}/>
              </div>
            </div>
            <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="179:845" data-ui-type="caption"><FlowText text="&#xA;              Messenger&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="179:846" data-name="Channel · QR code">
            <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[29px] shrink-0 size-[58px]" data-node-id="179:847" data-name="Frame">
              <div className="relative shrink-0 size-[24px]" data-node-id="179:848" data-name="Icon/qr">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconQr}/>
              </div>
            </div>
            <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="179:853" data-ui-type="caption"><FlowText text="&#xA;              QR code&#xA;            "/></p>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="179:854" data-name="Channel · More">
            <div className="bg-[var(--color-bg-muted,#e8e5e2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[29px] shrink-0 size-[58px]" data-node-id="179:855" data-name="Frame">
              <div className="relative shrink-0 size-[24px]" data-node-id="179:856" data-name="Icon/send">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSend}/>
              </div>
            </div>
            <p className="[word-break:break-word] font-semibold leading-[17px] relative shrink-0 text-[12px] text-[color:var(--color-text-secondary,#6b6882)] whitespace-nowrap" data-node-id="179:859" data-ui-type="caption"><FlowText text="&#xA;              More&#xA;            "/></p>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[var(--color-text-primary,#1a1832)] bottom-[8px] h-[5px] left-1/2 rounded-[3px] w-[134px]" data-node-id="179:860" data-name="Home Indicator"/>
    </div>);
}
