"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";

interface SheetProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/** Bottom sheet trên điện thoại, hộp thoại giữa màn hình trên desktop. */
export function Sheet({ title, onClose, children, footer }: SheetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const panel = panelRef.current;
    const container = containerRef.current;
    panel?.querySelector<HTMLElement>("[data-autofocus]")?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    // iOS không thu nhỏ trang khi bàn phím mở, nên tự đẩy sheet lên trên bàn phím.
    const vv = window.visualViewport;
    const update = () => {
      if (!container) return;
      const covered = vv ? window.innerHeight - vv.height - vv.offsetTop : 0;
      container.style.setProperty("--kb", `${covered > 80 ? Math.round(covered) : 0}px`);
    };
    update();
    vv?.addEventListener("resize", update);
    vv?.addEventListener("scroll", update);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      vv?.removeEventListener("resize", update);
      vv?.removeEventListener("scroll", update);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="sheet-backdrop fixed inset-0 z-50 flex items-end justify-center pb-[var(--kb,0px)] md:items-center md:p-4"
    >
      <div
        aria-hidden
        onClick={onClose}
        className="fixed inset-0 bg-black/45"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="sheet relative z-10 flex w-full max-w-[34rem] flex-col rounded-t-3xl bg-plane text-ink shadow-xl md:rounded-3xl"
      >
        <header className="flex items-center justify-between pt-3 pr-2 pl-5">
          <h2 id={titleId} className="text-lg font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="grid size-11 touch-manipulation place-items-center rounded-full text-muted active:bg-raised"
          >
            <X size={22} />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-2 pb-4">{children}</div>
        {footer && (
          <footer className="border-t border-line px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</footer>
        )}
      </div>
    </div>
  );
}
