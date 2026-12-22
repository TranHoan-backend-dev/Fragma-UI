import type { ReactNode, Ref } from "react";

export type HeaderMenuToggleProps = {
  open: boolean;
  onToggle: () => void;
  label: string;
  children: ReactNode;
  className?: string;
  buttonRef?: Ref<HTMLButtonElement>;
  controls?: string;
};

export function HeaderMenuToggle({
  open,
  onToggle,
  label,
  children,
  className,
  buttonRef,
  controls,
}: HeaderMenuToggleProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className={className}
      aria-label={label}
      aria-expanded={open}
      aria-controls={controls}
      onClick={onToggle}
    >
      {children}
    </button>
  );
}
