export default function BrandArrow({ direction = "right" }: { direction?: "right" | "left" }) {
  return <svg data-brand-arrow-svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, marginInlineStart: 6, transform: direction === "left" ? "rotate(180deg)" : undefined }}><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
