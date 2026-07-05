"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

type PopConfirmProps = {
  children: ReactNode;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  disabled?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onConfirm: () => void;
};

export function PopConfirm({
  children,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  disabled = false,
  open: controlledOpen,
  onOpenChange,
  onConfirm,
}: PopConfirmProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const open = controlledOpen ?? uncontrolledOpen;

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (disabled && nextOpen) {
        return;
      }

      setUncontrolledOpen(nextOpen);
      onOpenChange?.(nextOpen);
    },
    [disabled, onOpenChange],
  );

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, setOpen]);

  return (
    <div ref={containerRef} className="relative">
      <div onClick={() => setOpen(true)}>{children}</div>

      {open ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="popconfirm-title"
          className={cn(
            "absolute right-0 top-12 z-10 w-72 rounded-2xl border border-warm-border bg-warm-bg p-4 text-left shadow-[0_18px_60px_rgba(58,58,46,0.16)]",
          )}
        >
          <p
            id="popconfirm-title"
            className="text-sm font-semibold text-warm-ink"
          >
            {title}
          </p>
          {description ? (
            <p className="mt-1 text-xs leading-5 text-warm-ink/60">
              {description}
            </p>
          ) : null}
          <div className="mt-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-warm-border bg-warm-bg px-3 py-2 text-xs font-semibold text-warm-ink/70 transition-colors hover:bg-warm-paper hover:text-warm-ink focus:outline-none focus:ring-2 focus:ring-warm-accent focus:ring-offset-2 focus:ring-offset-warm-bg"
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={disabled}
              className="rounded-full bg-red-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-warm-bg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
