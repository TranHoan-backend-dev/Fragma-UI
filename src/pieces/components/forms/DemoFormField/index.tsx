import type { LabelHTMLAttributes, ReactNode } from "react";

export type DemoFormFieldProps = LabelHTMLAttributes<HTMLLabelElement> & {
  children: ReactNode;
};

export function DemoFormField({
  className = "",
  ...props
}: DemoFormFieldProps) {
  return (
    <label
      {...props}
      className={["field", className].filter(Boolean).join(" ")}
    />
  );
}
