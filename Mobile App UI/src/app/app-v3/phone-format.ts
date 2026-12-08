import { phoneKey } from "./auth-model";

/** One display format; stored values remain compatible with phone validation. */
export function formatPhoneNational(value: string) {
 const digits=phoneKey(value);
 return [digits.slice(0,4),digits.slice(4,7),digits.slice(7)].filter(Boolean).join(" ");
}
export function formatPhone(value: string) {
 const national=formatPhoneNational(value);
 return national?`+880 ${national}`:"";
}
export function phoneInputValue(value: string) {
 const digits=phoneKey(value);
 return digits?`+880${digits}`:"";
}
/** Preserve masked digits while giving static/sample labels the same grouping. */
export function formatPhoneText(text: string) {
 return text.replace(/0(1[3-9]\d{2})[- ]?[•·]{3}(\d{3})/g,"+880 $1 ••• $2")
  .replace(/(?<![\d])(?:\+?880[\s-]*|0)(1[3-9](?:[\s-]*\d){8})(?!\d)/g,(_,digits:string)=>formatPhone(digits));
}
