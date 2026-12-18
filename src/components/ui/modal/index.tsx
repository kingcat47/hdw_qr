import { X } from "lucide-react";
import { type ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

import s from "./styles.module.scss";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  headerExtra?: ReactNode;
  children: ReactNode;
  size?: "medium" | "large";
}

export default function Modal({
  open,
  onClose,
  title,
  description,
  headerExtra,
  children,
  size = "large",
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className={s.overlay} onClick={onClose}>
      <div
        className={`${s.dialog} ${s[size]}`}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={s.header}>
          <div className={s.titles}>
            {title && <div className={s.title}>{title}</div>}
            {description && <div className={s.description}>{description}</div>}
          </div>
          <button className={s.close} onClick={onClose} aria-label="닫기">
            <X />
          </button>
        </div>
        {headerExtra && <div className={s.headerExtra}>{headerExtra}</div>}
        <div className={s.body} id="modal-body">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
