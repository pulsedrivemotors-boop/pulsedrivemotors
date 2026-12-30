"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  side: "right" | "bottom";
  /** Right side only: room for photos and details instead of a list of links. */
  wide?: boolean;
  children: ReactNode;
  footer?: ReactNode;
}

/** Slide-out panel. A native modal <dialog> handles focus, Escape and the backdrop. */
export default function Sheet({ open, onClose, title, side, wide, children, footer }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      data-side={side}
      data-wide={wide || undefined}
      className="sheet"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <div className="flex flex-none items-center justify-between border-b border-white/10 pl-5 pr-3 h-[60px]">
          <p className="text-white font-semibold">{title}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-11 h-11 flex items-center justify-center rounded-lg text-gray-300 hover:text-lime-400"
          >
            <X size={22} />
          </button>
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4">{children}</div>
        {footer && <div className="flex-none border-t border-white/10 p-4">{footer}</div>}
      </div>
    </dialog>
  );
}
