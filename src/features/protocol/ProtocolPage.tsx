import { useState } from "react";
import { GitCompare } from "lucide-react";
import { assessments, diffProtocols, protocols } from "../../clinical-domain/domain";
export function ProtocolPage() {
  const [focus, setFocus] = useState("v2");
  const changes = diffProtocols(protocols[0], protocols[1]);
  return (
    <>
      <div className="subbar">
        <div>
          <span className="eyebrow">SCHEDULE OF ACTIVITIES</span>
          <p>Calculated from structured protocol requirements</p>
        </div>
        <div className="version">
          <button
            className={focus === "v1" ? "active" : ""}
            onClick={() => setFocus("v1")}
          >
            V1.0
          </button>
          <span>→</span>
          <button
            className={focus === "v2" ? "active" : ""}
            onClick={() => setFocus("v2")}
          >
            V2.0
          </button>
        </div>
      </div>
      <div className="focus-note">
        Viewing <b>{focus === "v1" ? "V1.0" : "V2.0"}</b> requirements · click a
        version to highlight its column
      </div>
      <section className="panel protocol">
        <div className="protocol-head">
          <span>Visit / requirement</span>
          <span>V1.0</span>
          <span>V2.0</span>
          <span>Change</span>
        </div>
        {protocols[1].visits.map((v) => {
          const old = protocols[0].visits.find((x) => x.id === v.id)!;
          const changed = changes.filter((c) => c.visit === v.name);
          return (
            <div className="protocol-row" key={v.id}>
              <div>
                <b>{v.name}</b>
                <small>Target day {v.targetDay}</small>
              </div>
              <span className={focus === "v1" ? "focused" : ""}>
                ±{old.windowBefore} days
                <br />
                {old.assessments.map((a) => (
                  <small key={a}>
                    {assessments[a as keyof typeof assessments]} ·{" "}
                  </small>
                ))}
              </span>
              <span
                className={
                  focus === "v2"
                    ? changed.length
                      ? "changed focused"
                      : "focused"
                    : changed.length
                      ? "changed"
                      : ""
                }
              >
                ±{v.windowBefore} days
                <br />
                {v.assessments.map((a) => (
                  <small key={a}>
                    {assessments[a as keyof typeof assessments]} ·{" "}
                  </small>
                ))}
              </span>
              <span>
                {changed.map((c) => (
                  <label key={c.id} className="tag">
                    {c.kind}
                  </label>
                ))}
              </span>
            </div>
          );
        })}
      </section>
      <div className="explain">
        <GitCompare size={18} />
        <span>
          <b>How to read this comparison</b>
          <br />
          Changes are derived at runtime from V1.0 and V2.0 definitions. V2.0
          applicability is determined per site effective date.
        </span>
      </div>
    </>
  );
}
