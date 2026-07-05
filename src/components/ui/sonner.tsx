"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="top-right"
      richColors
      closeButton
      toastOptions={{
        classNames: {
          toast:
            "border-warm-border bg-warm-paper text-warm-ink shadow-[0_20px_60px_rgba(58,58,46,0.18)]",
          title: "font-semibold text-warm-ink",
          description: "text-warm-ink/65",
          actionButton: "bg-warm-ink text-warm-bg",
          cancelButton: "bg-warm-bg text-warm-ink",
          closeButton: "border-warm-border bg-warm-paper text-warm-ink",
        },
      }}
      {...props}
    />
  );
}
