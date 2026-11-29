import { Fragment } from "react";

export default function RevealWords({ text, offset = 0 }: { text: string; offset?: number }) {
  return <>{text.split(" ").map((word, index) => <Fragment key={`${word}-${index}`}>
    {index > 0 ? " " : null}<span data-reveal-word style={{ transitionDelay: `${Math.min(280, (index + offset) * 45)}ms` }}>{word}</span>
  </Fragment>)}</>;
}
