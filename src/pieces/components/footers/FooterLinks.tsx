import type { AnchorHTMLAttributes, ReactNode } from "react";

export type FooterLink = {
  label: ReactNode;
  href: string;
  ariaLabel?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href">;

export type FooterLinksProps = {
  links: readonly FooterLink[];
  className?: string;
  copyright?: ReactNode;
};

export function FooterLinks({
  links,
  className = "",
  copyright,
}: FooterLinksProps) {
  return (
    <div
      className={["fg-shared-footer-links", className]
        .filter(Boolean)
        .join(" ")}
    >
      {copyright !== undefined && (
        <span className="fg-shared-footer-copyright">{copyright}</span>
      )}
      {links.map(({ label, href, ariaLabel, ...props }, index) => (
        <a
          key={`${href}-${index}`}
          href={href}
          aria-label={ariaLabel}
          {...props}
        >
          {label}
        </a>
      ))}
    </div>
  );
}
