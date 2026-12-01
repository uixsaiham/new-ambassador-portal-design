import { Plus_Jakarta_Sans, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
const jakarta=Plus_Jakarta_Sans({subsets:["latin"],variable:"--font-jakarta"});
const bengali=Noto_Sans_Bengali({subsets:["bengali"],variable:"--font-bengali"});
export const metadata={title:"Your next chapter · BHE Uni",description:"Explore your UK university options with a BHE Uni admissions advisor."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${jakarta.variable} ${bengali.variable}`}>{children}</body></html>}
