import type { CSSProperties, HTMLAttributes } from "react";

export type DemoFrameProps = HTMLAttributes<HTMLDivElement> & {
  style?: CSSProperties;
};

export function DemoFrame({ className = "", style, ...props }: DemoFrameProps) {
  return (
    <div
      {...props}
      className={["fg-demo-frame", className].filter(Boolean).join(" ")}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        containerType: "size",
        isolation: "isolate",
        overflow: "hidden",
        ...style,
      }}
    />
  );
}
