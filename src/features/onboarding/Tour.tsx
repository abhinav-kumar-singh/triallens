import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import "./tour.css";
const steps = [
  {
    eyebrow: "01 · START HERE",
    title: "Begin with the overview",
    body: "The overview summarizes the amendment and shows where coordinator attention is needed. The metric cards are your shortcuts into investigation.",
  },
  {
    eyebrow: "02 · COMPARE",
    title: "See what changed in V2.0",
    body: "Open Protocol compare to review the changed visit windows, added ECG requirement, and removed physical examination.",
  },
  {
    eyebrow: "03 · INVESTIGATE",
    title: "Follow the impact",
    body: "Metric cards open the Participant impact explorer with the matching filter already selected, so you can see who is affected.",
  },
  {
    eyebrow: "04 · SHORTCUT",
    title: "Jump to open findings",
    body: "Select the Open findings card to open the impact explorer with unresolved findings already selected. From there, open a participant to review the details.",
  },
];
export function Tour() {
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(
    () => localStorage.getItem("triallens-tour-complete") !== "true",
  );
  const [position, setPosition] = useState({ top: 24, left: 270, arrow: 28 });
  const cardRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const updatePosition = () => {
      const anchor =
        step < 3
          ? document.querySelector(`aside nav button:nth-child(${step + 1})`)
          : document.querySelector(".metric-grid .metric:first-child");
      const target = anchor as HTMLElement | null;
      const card = cardRef.current as HTMLDivElement | null;
      if (!target || !card) return;
      const rect = target.getBoundingClientRect();
      const box = card.getBoundingClientRect();
      const top = Math.max(
        12,
        Math.min(
          window.innerHeight - box.height - 12,
          rect.top + rect.height / 2 - box.height / 2,
        ),
      );
      setPosition({
        left: Math.max(76, Math.min(window.innerWidth - box.width - 18, rect.right + 18)),
        top,
        arrow: Math.max(
          18,
          Math.min(box.height - 28, rect.top + rect.height / 2 - top - 9),
        ),
      });
    };
    const frame = window.requestAnimationFrame(updatePosition);
    window.addEventListener("resize", updatePosition);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", updatePosition);
    };
  }, [open, step]);
  if (!open) return null;
  const current = steps[step];
  const finish = () => {
    localStorage.setItem("triallens-tour-complete", "true");
    setOpen(false);
  };
  return (
    <div
      className="tour-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="TrialLens guide"
    >
      <div
        ref={cardRef}
        style={
          {
            top: position.top,
            left: position.left,
            "--tour-arrow-top": `${position.arrow}px`,
          } as any
        }
        className={`tour-card step-${step}`}
      >
        <span
          className="tour-arrow"
          aria-hidden="true"
          style={{ top: `${position.arrow}px` }}
        />
        <button className="tour-close" onClick={finish} aria-label="Skip guide">
          <X size={17} />
        </button>
        <div className="tour-progress">
          <span style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
        </div>
        <div className="tour-eyebrow">{current.eyebrow}</div>
        <h2>{current.title}</h2>
        <p>{current.body}</p>
        <div className="tour-footer">
          <button className="tour-skip" onClick={finish}>
            Skip guide
          </button>
          <span className="tour-count">
            {step + 1} / {steps.length}
          </span>
          {step < steps.length - 1 ? (
            <button className="tour-next" onClick={() => setStep(step + 1)}>
              Next <ArrowRight size={15} />
            </button>
          ) : (
            <button className="tour-next" onClick={finish}>
              Get started <CheckCircle2 size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
