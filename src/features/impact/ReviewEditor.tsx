import { CheckCircle2 } from "lucide-react";
export function ReviewEditor({
  reviewing,
  setReviewing,
  outcome,
  setOutcome,
  note,
  setNote,
  setReviewed,
}: any) {
  if (!reviewing) return null;
  return (
    <div className="review-editor">
      <div className="review-editor-head">
        <div>
          <span className="eyebrow">REVIEW FINDING</span>
          <b>Record coordinator decision</b>
        </div>
        <button onClick={() => setReviewing(null)} aria-label="Close review editor">×</button>
      </div>
      <label>
        Outcome
        <select aria-label="Review outcome" value={outcome} onChange={(e) => setOutcome(e.target.value)}>
          <option>Follow-up required</option>
          <option>No action needed</option>
          <option>Escalate to CRA</option>
        </select>
      </label>
      <label>
        Review note
        <textarea
          aria-label="Review note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add context for the next reviewer"
          rows={3}
        />
      </label>
      <button
        className="save-review"
        onClick={() => {
          setReviewed((x: string[]) => [...x, reviewing]);
          setReviewing(null);
          setNote("");
        }}
      >
        Save review <CheckCircle2 size={15} />
      </button>
    </div>
  );
}
