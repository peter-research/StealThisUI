"use client";

import * as React from "react";
import { cn } from "../../lib/cn";

type SheetSide = "left" | "right" | "top" | "bottom";

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: SheetSide;
  children: React.ReactNode;
  className?: string;
}

export function SimpleSheet({
  open,
  onOpenChange,
  side = "right",
  children,
  className,
}: SheetProps) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  const sideClasses: Record<SheetSide, string> = {
    right: "right-0 top-0 h-full w-80 translate-x-full data-[state=open]:translate-x-0",
    left: "left-0 top-0 h-full w-80 -translate-x-full data-[state=open]:translate-x-0",
    top: "left-0 top-0 w-full h-64 -translate-y-full data-[state=open]:translate-y-0",
    bottom: "left-0 bottom-0 w-full h-64 translate-y-full data-[state=open]:translate-y-0",
  };

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        data-state="open"
        className={cn(
          "absolute bg-background text-foreground shadow-xl transition-transform duration-200 ease-out",
          sideClasses[side],
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function SimpleSheetHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center justify-between p-4 border-b", className)} {...props} />;
}

export function SimpleSheetTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn("text-lg font-semibold", className)} {...props} />;
}

export function SimpleSheetContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-4 overflow-auto", className)} {...props} />;
}

export function SimpleSheetClose({
  onClose,
  className,
}: {
  onClose: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClose}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted",
        className
      )}
      aria-label="Close"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    </button>
  );
}
