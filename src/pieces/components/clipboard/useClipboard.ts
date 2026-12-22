import { useCallback, useEffect, useState } from "react";

export type ClipboardStatus = "idle" | "copied" | "error";

export type UseClipboardOptions = {
  resetAfter?: number;
  fallbackPrompt?: boolean;
};

export function useClipboard(
  value: string | (() => string),
  options: UseClipboardOptions = {},
) {
  const { resetAfter = 2300, fallbackPrompt = false } = options;
  const [status, setStatus] = useState<ClipboardStatus>("idle");

  useEffect(() => {
    if (status === "idle" || resetAfter <= 0) return;
    const timer = window.setTimeout(() => setStatus("idle"), resetAfter);
    return () => window.clearTimeout(timer);
  }, [resetAfter, status]);

  const reset = useCallback(() => setStatus("idle"), []);
  const copy = useCallback(async () => {
    const text = typeof value === "function" ? value() : value;
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
      return true;
    } catch {
      if (fallbackPrompt) {
        window.prompt("Copy this link", text);
        setStatus("copied");
        return true;
      }
      setStatus("error");
      return false;
    }
  }, [fallbackPrompt, value]);

  return { status, copy, reset };
}
