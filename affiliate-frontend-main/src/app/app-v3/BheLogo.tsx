import Image from "next/image";

export default function BheLogo({ width = 144, variant = "dark" }: { width?: number; variant?: "dark" | "light" }) {
  return <Image src={variant === "dark" ? "/logo-white.png" : "/logo.png"} alt="BHE UNI" width={width} height={Math.round(width * 530 / 1280)} unoptimized style={{ display: "block", width, height: "auto", objectFit: "contain", flexShrink: 0 }} />;
}
