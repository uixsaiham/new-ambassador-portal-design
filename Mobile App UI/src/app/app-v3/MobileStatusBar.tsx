import s from "./workspace.module.css";

export default function MobileStatusBar({ scale, dark = false, transparent = false }: { scale: number; dark?: boolean; transparent?: boolean }) {
  return <div className={s.sharedStatusBar} style={{ zoom: scale, backgroundColor: transparent ? "transparent" : dark ? "#2a3374" : "#faf8f6", color: dark ? "#fff" : "#0a0a0f" }}>
    <span className={s.statusTime}>9:41</span>
    <span className={s.dynamicIsland} />
    <span className={s.statusIndicators}>
      <svg width="19" height="16" viewBox="0 0 19 16" fill="currentColor"><rect x="0" y="11" width="3" height="5" rx="1"/><rect x="5" y="8" width="3" height="8" rx="1"/><rect x="10" y="4" width="3" height="12" rx="1"/><rect x="15" width="3" height="16" rx="1"/></svg>
      <svg width="17" height="16" viewBox="0 0 20 18" fill="currentColor"><path d="M0 5a15 15 0 0 1 20 0l-2.3 2.5a11.5 11.5 0 0 0-15.4 0L0 5Zm4 4.4a9 9 0 0 1 12 0l-2.4 2.5a5.5 5.5 0 0 0-7.2 0L4 9.4Zm4 4.3a3 3 0 0 1 4 0L10 16l-2-2.3Z"/></svg>
      <svg width="28" height="14" viewBox="0 0 29 14" fill="none"><rect x=".5" y=".5" width="24" height="13" rx="3.5" stroke="currentColor" strokeOpacity=".35"/><rect x="3" y="3" width="19" height="8" rx="2" fill="currentColor"/><path d="M27 4v6" stroke="currentColor" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round"/></svg>
    </span>
  </div>;
}
