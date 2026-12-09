import { Activity, ArrowRight, ChevronRight } from "lucide-react";
import { diffProtocols, protocols, sites } from "../../clinical-domain/domain";

export function MetricCard({ label, value, note, tone = "", onClick }: any) {
  return (
    <button className={`metric ${tone}`} onClick={onClick} aria-label={`Open ${label}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </button>
  );
}
export function OverviewPage({ metrics, findings, nav }: any) {
  return (
    <>
      <section className="hero">
        <div>
          <span className="pill amber">● Review in progress</span>
          <h2>
            Make the amendment
            <br />
            <em>operationally clear.</em>
          </h2>
          <p>
            Understand what changed in V2.0, when it applies, and which
            participant visits need attention.
          </p>
          <button
            className="primary"
            onClick={() => nav("/impact?filter=scheduling-conflict")}
          >
            Open impact explorer <ArrowRight size={16} />
          </button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Activity size={100} />
        </div>
      </section>
      <div className="metric-grid">
        <MetricCard
          label="Open findings"
          value={findings.filter((f: any) => f.status === "open").length}
          note="Across 48 participants"
          onClick={() => nav("/impact?filter=open")}
        />
        <MetricCard
          label="Scheduling conflicts"
          value={metrics.conflicts}
          note="Need coordinator review"
          tone="red"
          onClick={() => nav("/impact?filter=scheduling-conflict")}
        />
        <MetricCard
          label="Assessment gaps"
          value={metrics.gaps}
          note="Mostly Day 28 ECG"
          tone="amber"
          onClick={() => nav("/impact?filter=assessment-gap")}
        />
        <MetricCard
          label="Reviews complete"
          value={`${findings.filter((f: any) => f.status === "reviewed").length} / ${findings.length}`}
          note="Finding-level progress"
          tone="green"
          onClick={() => nav("/impact?filter=reviewed")}
        />
      </div>
      <div className="columns">
        <section className="panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">AMENDMENT 02</span>
              <h3>What changed in V2.0</h3>
            </div>
            <button className="link" onClick={() => nav("/protocol")} aria-label="Compare protocols">
              Compare protocols <ChevronRight size={15} />
            </button>
          </div>
          <div className="change-list">
            {diffProtocols(protocols[0], protocols[1]).map((c: any) => (
              <div className="change" key={c.id}>
                <span className="change-icon">
                  {c.kind === "Window" ? "↔" : "+"}
                </span>
                <div>
                  <b>{c.visit}</b>
                  <p>
                    {c.kind} · <del>{c.before}</del> <strong>{c.after}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">SITE IMPLEMENTATION</span>
              <h3>V2.0 rollout</h3>
            </div>
          </div>
          {sites.map((s) => (
            <div className="site" key={s.id}>
              <div className="site-dot" />
              <div>
                <b>{s.name}</b>
                <small>{s.participants} participants</small>
              </div>
              <span>{s.v2Effective.slice(5).replace("-", " / ")}</span>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
