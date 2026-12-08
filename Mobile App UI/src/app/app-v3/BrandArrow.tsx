import AppIcon from "../../components/AppIcon";
export default function BrandArrow({ direction = "right" }: { direction?: "right" | "left" }) {
 return <AppIcon name={direction==="left"?"arrow-left":"arrow-right"} style={{fontSize:20,marginInlineStart:6}}/>;
}
