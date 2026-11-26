import type { ReactNode } from "react";
import { marqueeTech } from "@/config/marquee";

function TechGroup() {
  const items: ReactNode[] = [];

  marqueeTech.forEach((name, index) => {
    items.push(<li key={name}>{name}</li>);
    if (index < marqueeTech.length - 1) {
      items.push(
        <li key={`dot-${name}`} className="dot-sep" aria-hidden />,
      );
    }
  });

  return <ul className="marquee__group">{items}</ul>;
}

/** Infinite horizontal tech strip — two identical groups for the CSS loop */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        <TechGroup />
        <TechGroup />
      </div>
    </div>
  );
}