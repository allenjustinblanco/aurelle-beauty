import { ArrowRight, List, X } from "@phosphor-icons/react";

const shared = {
  size: 20,
  weight: "regular" as const,
  "aria-hidden": true,
};

export function MenuGlyph() {
  return <List {...shared} />;
}

export function CloseGlyph() {
  return <X {...shared} />;
}

export function ArrowRightGlyph() {
  return <ArrowRight size={16} weight="regular" aria-hidden={true} />;
}
