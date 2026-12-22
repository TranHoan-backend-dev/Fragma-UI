import type { HTMLAttributes, ReactNode } from "react";

export type DemoFormStackProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function DemoFormStack({
  className = "",
  ...props
}: DemoFormStackProps) {
  return (
    <div
      {...props}
      className={["stack", className].filter(Boolean).join(" ")}
    />
  );
}
