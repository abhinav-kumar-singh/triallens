import { useEffect, useMemo, useState } from "react";
import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
import { GitCompare, LayoutDashboard, ShieldAlert, Users } from "lucide-react";
import { allFindings, participants } from "../clinical-domain/domain";
import { OverviewPage } from "../features/overview/OverviewPage";
import { ProtocolPage } from "../features/protocol/ProtocolPage";
import { ImpactPage } from "../features/impact/ImpactPage";
import { Tour } from "../features/onboarding/Tour";
import {
  ErrorScreen,
  LoadingScreen,
} from "../shared/components/WorkspaceStates";
import "./styles/styles.css";
export function App({ initialDataState = "loading" }: { initialDataState?: "loading" | "ready" | "error" }) {
  const nav = useNavigate(),
    loc = useLocation();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(participants[0].id);
  const [reviewed, setReviewed] = useState<string[]>([]);
  const [dataState, setDataState] = useState(initialDataState);
  const loadStudy = () => {
    setDataState("loading");
    setTimeout(() => setDataState("ready"), 350);
  };
  useEffect(() => {
    if (initialDataState === "loading") loadStudy();
  }, [initialDataState]);
  const findings = useMemo(
    () =>
      allFindings().map((f) =>
        reviewed.includes(f.id) ? { ...f, status: "reviewed" as const } : f,
      ),
    [reviewed],
  );
  const path = loc.pathname;
  useEffect(() => {
    const requested = new URLSearchParams(loc.search).get("filter");
    if (path === "/impact" && requested) setFilter(requested);
  }, [loc.search, path]);
  const metrics = {
    conflicts: findings.filter(
      (f) => f.type === "scheduling-conflict" && f.status === "open",
    ).length,
    gaps: findings.filter(
      (f) => f.type === "assessment-gap" && f.status === "open",
    ).length,
  };
  if (dataState === "loading") return <LoadingScreen />;
  if (dataState === "error") return <ErrorScreen onRetry={loadStudy} />;
  return (
    <div className="app">
      <aside>
        <div className="brand">
          <div className="mark">TL</div>
          <div>
            <strong>TrialLens</strong>
            <small>Protocol intelligence</small>
          </div>
        </div>
        <div className="study">
          <span>ACTIVE STUDY</span>
          <b>AURORA-02</b>
          <small>CT-2026-014 · Phase II</small>
        </div>
        <nav>
          {[
            ["/", "Overview", LayoutDashboard],
            ["/protocol", "Protocol compare", GitCompare],
            ["/impact", "Participant impact", Users],
          ].map(([href, label, Icon]: any) => (
            <button
              aria-label={`Open ${label}`}
              className={path === href ? "active" : ""}
              onClick={() => nav(href)}
              key={href}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </nav>
        <div className="side-note">
          <ShieldAlert size={16} />
          <span>
            <b>Amendment 02</b> is in review.
            <br />
            Implementation varies by site.
          </span>
        </div>
        <div className="avatar">
          MR{" "}
          <span>
            Maria Rodriguez
            <br />
            <small>Clinical coordinator</small>
          </span>
        </div>
      </aside>
      <main>
        <header>
          <div>
            <span className="eyebrow">AURORA-02 / WORKSPACE</span>
            <h1>
              {path === "/"
                ? "Study overview"
                : path === "/protocol"
                  ? "Protocol comparison"
                  : "Participant impact explorer"}
            </h1>
          </div>
          <div className="header-meta">
            <span className="live">
              <i />
              Synthetic data
            </span>
            <span>Updated 10 Dec 2026</span>
          </div>
        </header>
        {path === "/" && (
          <OverviewPage metrics={metrics} findings={findings} nav={nav} />
        )}{" "}
        {path === "/protocol" && <ProtocolPage />}
        {path === "/impact" && (
          <ImpactPage
            query={query}
            setQuery={setQuery}
            filter={filter}
            setFilter={setFilter}
            participants={participants}
            selected={selected}
            setSelected={setSelected}
            findings={findings}
            reviewed={reviewed}
            setReviewed={setReviewed}
          />
        )}
      </main>
      <Tour />
    </div>
  );
}
export function AppRoot() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
