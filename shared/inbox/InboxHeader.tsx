import type { ReactNode } from "react";

export type InboxHeaderProps = {
  title: ReactNode;
  count?: number;
  children?: ReactNode;
  className?: string;
};

export function InboxHeader({
  title,
  count,
  children,
  className = "",
}: InboxHeaderProps) {
  return (
    <div
      className={["fg-shared-inbox-header", className]
        .filter(Boolean)
        .join(" ")}
    >
      <strong>
        {title}
        {count !== undefined && ` · ${count}`}
      </strong>
      {children}
    </div>
  );
}
