import type { ButtonHTMLAttributes } from "react";
import AppIcon from "../../components/AppIcon";
type Props=Omit<ButtonHTMLAttributes<HTMLButtonElement>,"children">;
export default function BackButton({className="",type="button","aria-label":label="Go back",...props}:Props){
 return <button {...props} type={type} data-name="Back" aria-label={label} className={`mobile-back-button ${className}`}><AppIcon name="arrow-left"/></button>;
}
