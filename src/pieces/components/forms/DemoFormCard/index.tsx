import type { HTMLAttributes, ReactNode } from "react";

export type DemoFormCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function DemoFormCard({ className = "", ...props }: DemoFormCardProps) {
  return (
    <div {...props} className={["box", className].filter(Boolean).join(" ")} />
  );
}
