import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Search,
} from "lucide-react";
import {
  findingsFor,
  protocols,
  sites,
  visits,
} from "../../clinical-domain/domain";
import { ReviewEditor } from "./ReviewEditor";
const labels: any = {
  "scheduling-conflict": "Scheduling conflict",
  "assessment-gap": "Assessment gap",
};
export function ImpactPage({
  query,
  setQuery,
  filter,
  setFilter,
  participants,
  selected,
  setSelected,
  findings,
  setReviewed,
}: any) {
  const current = participants.find((p: any) => p.id === selected)!;
  const [memoNote, setMemoNote] = useState("");
  const [reviewing, setReviewing] = useState(null);
  const [outcome, setOutcome] = useState("Follow-up required");
  const matches = (f: any) =>
    filter === "all" ||
    (filter === "open"
      ? f.status === "open"
      : filter === "reviewed"
        ? f.status === "reviewed"
        : f.type === filter && f.status === "open");
  const visible = findings.filter(matches);
  const rows = participants.filter(
    (p: any) =>
      (p.id.toLowerCase().includes(query.toLowerCase()) ||
        sites
          .find((s: any) => s.id === p.siteId)
          ?.name.toLowerCase()
          .includes(query.toLowerCase())) &&
      visible.some((f: any) => f.participantId === p.id),
  );
  useEffect(() => {
    if (rows.length && !rows.some((p: any) => p.id === selected))
      setSelected(rows[0].id);
  }, [filter, query, selected]);
  return (
    <div className="impact-layout">
      <section>
        <div className="impact-context">
          <div>
            <span className="eyebrow">ACTIVE INVESTIGATION</span>
            <b>
              {filter === "all"
                ? "All findings"
                : filter === "open"
                  ? "Open findings"
                  : filter === "scheduling-conflict"
                    ? "Scheduling conflicts"
                    : filter === "assessment-gap"
                      ? "Assessment gaps"
                      : "Reviews complete"}
            </b>
          </div>
          <span className="context-count">{rows.length} participants</span>
        </div>
        <div className="toolbar">
          <div className="search">
            <Search size={16} />
            <input
              aria-label="Search participant or site"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search participant or site"
            />
          </div>
          <select aria-label="Filter findings" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All findings</option>
            <option value="scheduling-conflict">Scheduling conflicts</option>
            <option value="assessment-gap">Assessment gaps</option>
            <option value="open">All open findings</option>
            <option value="reviewed">Reviews complete</option>
          </select>
        </div>
        <div className="result-count">
          {rows.length} participants{" "}
          <span>· {visible.length} matching findings</span>
        </div>
        {rows.length ? (
          <div className="participant-list">
            {rows.map((p: any) => {
              const fs = visible.filter((f: any) => f.participantId === p.id);
              return (
                <button
                  aria-label={`Select participant ${p.id}`}
                  className={`participant ${selected === p.id ? "selected" : ""}`}
                  onClick={() => setSelected(p.id)}
                  key={p.id}
                >
                  <div className="participant-id">
                    <b>{p.id}</b>
                    <small>
                      {sites.find((s: any) => s.id === p.siteId)?.name}
                    </small>
                  </div>
                  <div className="mini-track">
                    <i style={{ left: "14%" }} />
                    <i className="warn" style={{ left: "78%" }} />
                    <span />
                  </div>
                  <span className="finding-count">
                    {fs.filter((f: any) => f.status === "open").length || "✓"}
                  </span>
                  <ChevronRight size={15} />
                </button>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <b>No findings match this view</b>
            <span>Try another filter or clear your search.</span>
            <button
              onClick={() => {
                setFilter("all");
                setQuery("");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
      <aside className="inspector">
        <span className="eyebrow">PARTICIPANT INSPECTOR</span>
        <h2>{current.id}</h2>
        <p>
          {sites.find((s: any) => s.id === current.siteId)?.name} · Enrolled{" "}
          {current.enrollmentDate}
        </p>
        <div className="inspector-rule" />
        <h4>Visit timeline</h4>
        {visits
          .filter((v: any) => v.participantId === current.id)
          .map((v: any) => (
            <div className="visit-card" key={v.id}>
              <div className="visit-line">
                <span className="timeline-dot" />
                <div>
                  <b>
                    {protocols[1].visits.find((x) => x.id === v.visitId)?.name}
                  </b>
                  <small>
                    Actual day {v.day} · {v.actualDate.slice(0, 10)}
                  </small>
                </div>
              </div>
              {findingsFor(current)
                .filter((f: any) => f.visitId === v.id && matches(f))
                .map((f: any) => (
                  <div className={`finding ${f.status}`} key={f.id}>
                    <span>{f.type === "scheduling-conflict" ? "!" : "△"}</span>
                    <div>
                      <b>{labels[f.type]}</b>
                      <p>{f.message}</p>
                      <small>
                        {f.protocol} ·{" "}
                        {f.status === "reviewed"
                          ? "Reviewed"
                          : "Requires review"}
                      </small>
                    </div>
                    {f.status === "open" && (
                      <button
                        onClick={() => setReviewing(f.id)}
                        title="Review finding"
                      >
                        <CheckCircle2 size={17} />
                      </button>
                    )}
                  </div>
                ))}
            </div>
          ))}
        <div className="assumption">
          <ClipboardList size={16} />
          <span>
            Findings are deterministic and synthetic. A site uses V2.0 on or
            after its effective date.
          </span>
        </div>
        <ReviewEditor
          reviewing={reviewing}
          setReviewing={setReviewing}
          outcome={outcome}
          setOutcome={setOutcome}
          note={memoNote}
          setNote={setMemoNote}
          setReviewed={setReviewed}
        />
      </aside>
    </div>
  );
}
