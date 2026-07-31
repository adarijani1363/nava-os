"use client";

import { useEffect, useCallback } from "react";
import { cn } from "@/lib/cn";
import type { ModalProps } from "@/types/ui";

export function Modal({
  open,
  onClose,
  title,
  children,
  className,
}: ModalProps) {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, handleEscape]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal
        aria-labelledby={title ? "modal-title" : undefined}
        className={cn(
          "relative w-full max-w-lg rounded-2xl glass-card p-6",
          "shadow-lg animate-slide-up",
          className
        )}
      >
        {title && (
          <h2
            id="modal-title"
            className="text-lg font-semibold text-foreground/90 mb-4"
          >
            {title}
          </h2>
        )}
        {children}
      </div>
    </div>
  );
}
