"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, RefreshCw, Upload, X } from "lucide-react";
import { apiClient, type RegulationSummary, type ValidationResult } from "@/services/api";

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? "Date unavailable" : date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function verdictClass(verdict: ValidationResult["verdict"]) {
  return verdict === "LOW" ? "status status-pass" : verdict === "MID" ? "status status-review" : "status status-block";
}

function WorkflowRoute() {
  const stages = [
    { title: "Policy intake", detail: "Upload a policy document" },
    { title: "Extract & categorize", detail: "Compile rules into A1–C" },
    { title: "Pre-push scan", detail: "Check staged changes locally" },
    { title: "Backend validation", detail: "Return a verdict for uncertain findings" },
    { title: "Human review", detail: "Optional: resolve medium-risk findings" },
    { title: "Verdict record", detail: "Keep the decision trail" },
  ];

  return (
    <section className="panel" aria-labelledby="workflow-title">
      <div className="panel-head">
        <div>
          <h2 className="panel-title" id="workflow-title">From policy to verdict</h2>
          <p className="panel-note">The documented path from policy intake to a recorded decision.</p>
        </div>
        <span className="status status-neutral">Workflow</span>
      </div>
      <ol className="pipeline-route">
        {stages.map((stage, index) => (
          <li className="pipeline-stop" key={stage.title}>
            <span className="pipeline-node" aria-hidden="true">{index + 1}</span>
            <div>
              <h3>{stage.title}</h3>
              <p>{stage.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function DashboardPage() {
  const [validations, setValidations] = useState<ValidationResult[] | null>(null);
  const [regulations, setRegulations] = useState<RegulationSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actioning, setActioning] = useState<string | null>(null);
  const [demoMode, setDemoMode] = useState(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    setError(null);
    try {
      const [records, sources] = await Promise.all([
        apiClient.getValidations(),
        apiClient.getRegulations(),
      ]);
      setValidations(records);
      setRegulations(sources);
    } catch (cause) {
      setValidations(null);
      setRegulations(null);
      setError(cause instanceof Error ? cause.message : "Could not load records from the backend.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    const onDataMode = (event: Event) => setDemoMode((event as CustomEvent<{ mode: "demo" | "live" }>).detail.mode === "demo");
    window.addEventListener("ferretops:data-mode", onDataMode);
    return () => window.removeEventListener("ferretops:data-mode", onDataMode);
  }, []);

  const decide = async (id: string, action: "approve" | "reject") => {
    if (demoMode) return;
    setActioning(id);
    setError(null);
    try {
      if (action === "approve") await apiClient.approveHITL(id);
      else await apiClient.rejectHITL(id);
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : `Could not ${action} this validation.`);
    } finally {
      setActioning(null);
    }
  };

  const pending = validations?.filter((item) => item.verdict === "MID" && item.status === "pending") ?? [];
  const recent = validations?.slice().sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 6) ?? [];

  return (
    <main className="page-wrap">
      <header className="page-head">
        <div className="page-head-copy">
          <h1 className="page-title">Operations overview</h1>
          <p className="page-description">Follow policy intake, inspect validation decisions, and resolve the cases waiting for review.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn" onClick={() => void load()} disabled={refreshing} aria-label="Refresh overview">
            <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} /> Refresh
          </button>
          <Link className="btn btn-primary" href="/upload"><Upload size={15} /> Add policy</Link>
        </div>
      </header>

      <div className="content-stack">
        {error && <div className="error-state" role="alert">Could not refresh the overview: {error}</div>}

        <section className="summary-strip" aria-label="Loaded record counts" aria-busy={loading}>
          <div className="summary-item"><span className="summary-value">{validations?.length ?? "—"}</span><span className="summary-label">Validation records</span></div>
          <div className="summary-item"><span className="summary-value">{pending.length}</span><span className="summary-label">Awaiting operator review</span></div>
          <div className="summary-item"><span className="summary-value">{regulations?.length ?? "—"}</span><span className="summary-label">Policy sources ingested</span></div>
        </section>

        <WorkflowRoute />

        <section className="panel" id="approvals" aria-labelledby="approvals-title">
          <div className="panel-head">
            <div>
              <h2 className="panel-title" id="approvals-title">Waiting for review</h2>
              <p className="panel-note">High-risk findings block the local push. Medium-risk findings can wait for operator review.{demoMode ? " Sample mode disables these decisions." : ""}</p>
            </div>
            <span className="status status-review">{pending.length} pending</span>
          </div>
          {loading ? <p className="empty-state" aria-live="polite">Loading validation records…</p> : pending.length === 0 ? (
            <p className="empty-state">No validations are waiting for review.</p>
          ) : (
            <ul className="review-list">
              {pending.map((item) => (
                <li className="review-item" key={item.validation_id}>
                  <div className="review-copy">
                    <span className="status status-review">Medium risk · pending</span>
                    <p>{item.reasoning || "This validation needs an operator decision."}</p>
                    <span className="data-mono muted">{item.validation_id} · {formatDate(item.created_at)}</span>
                  </div>
                  <div className="review-actions">
                    <button className="btn btn-pass" type="button" disabled={demoMode || actioning === item.validation_id} onClick={() => void decide(item.validation_id, "approve")}><Check size={14} /> Approve</button>
                    <button className="btn btn-block" type="button" disabled={demoMode || actioning === item.validation_id} onClick={() => void decide(item.validation_id, "reject")}><X size={14} /> Reject</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel" aria-labelledby="records-title">
          <div className="panel-head">
            <div>
              <h2 className="panel-title" id="records-title">Recent validation records</h2>
              <p className="panel-note">Verdicts returned by the backend validation workflow.</p>
            </div>
            <Link className="btn btn-quiet records-action" href="/validate">Run a check <ArrowRight size={14} /></Link>
          </div>
          {loading ? <p className="empty-state">Loading validation records…</p> : recent.length === 0 ? (
            <p className="empty-state">No validation records are available yet. Use the CLI or run a manual check.</p>
          ) : (
            <div className="table-scroll">
              <table className="data-table compact-table" aria-label="Recent validation records">
                <thead><tr><th>Validation</th><th>Decision</th><th>Status</th><th>Created</th><th>Record</th></tr></thead>
                <tbody>{recent.map((item) => (
                  <tr key={item.validation_id}>
                    <td data-label="Validation"><span className="data-mono">{item.validation_id}</span><p className="record-reason">{item.reasoning || "No explanation returned."}</p></td>
                    <td data-label="Decision"><span className={verdictClass(item.verdict)}>{item.verdict} risk</span></td>
                    <td data-label="Status"><span className="status status-neutral">{item.status}</span></td>
                    <td data-label="Created">{formatDate(item.created_at)}</td>
                    <td data-label="Record">{item.activity_logged ? <span className="status status-pass">Logged</span> : <span className="status status-neutral">Not logged</span>}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
