import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Download, X } from "lucide-react";

interface ResumeModalProps {
  open: boolean;
  resumePath: string;
  onClose: () => void;
}

export function ResumeModal({ open, resumePath, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="connect-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="connect-modal inspect-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
      >
        <div className="connect-modal__header">
          <div>
            <p className="eyebrow">RESUME PREVIEW</p>
            <h3 id="resume-modal-title">Raju Kumar - Resume</h3>
          </div>
          <div className="case-study-modal__actions">
            <a
              href={resumePath}
              download="Raju_Kumar_Resume.pdf"
              className="btn btn--primary btn--small"
            >
              <Download size={14} /> Download PDF
            </a>
            <button
              type="button"
              className="header-icon-btn"
              aria-label="Close resume preview"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="inspect-modal__viewer" style={{ height: "min(72vh, 640px)", marginTop: 0 }}>
          <iframe
            title="Raju Kumar Resume"
            src={`${resumePath}#toolbar=0&navpanes=0`}
          />
        </div>

      </section>
    </div>,
    document.body,
  );
}
