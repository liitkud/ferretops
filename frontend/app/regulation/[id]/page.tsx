"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { apiClient, type GovernanceManifest } from "@/services/api";

function DisplayGroup({ title, code, description, children }: { title: string; code: string; description: string; children: ReactNode }) {
  return <section className="detail-group"><header className="detail-group-head"><div><h2>{title}</h2><p>{description}</p></div><span className="status status-neutral">{code}</span></header>{children}</section>;
}

export default function RegulationDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const [manifest, setManifest] = useState<GovernanceManifest | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    if (!id) return;
    setRefreshing(true);
    setError(null);
    try { setManifest(await apiClient.getRegulation(id)); }
    catch (cause) { setManifest(null); setError(cause instanceof Error ? cause.message : "Could not load this policy source."); }
    finally { setLoading(false); setRefreshing(false); }
  }, [id]);

  useEffect(() => { void load(); }, [load]);

  const buckets = manifest?.buckets;
  return (
    <main className="page-wrap">
      <div className="detail-back"><Link href="/policy" className="back-link"><ArrowLeft size={15} /> Policies</Link><button className="btn btn-quiet" type="button" onClick={() => void load()} disabled={refreshing} aria-label="Refresh policy source"><RefreshCw size={15} className={refreshing ? "animate-spin" : ""} /></button></div>
      {loading ? <p className="empty-state" aria-busy="true">Loading policy source…</p> : error ? <div className="content-stack"><div className="error-state" role="alert">Could not load policy source: {error}</div><Link className="btn" href="/policy">Return to policies</Link></div> : manifest && buckets ? (
        <>
          <header className="page-head detail-page-head">
            <div className="page-head-copy">
              <h1 className="page-title">{manifest.meta.source_name}</h1>
              <p className="page-description">Compiled rule manifest for this ingested source.</p>
            </div>
          </header>
          <div className="content-stack">
            <dl className="detail-summary">
              <div><dt>Source ID</dt><dd className="data-mono">{manifest.meta.source_uuid}</dd></div>
              <div><dt>Source type</dt><dd>{manifest.meta.source_type.replaceAll("_", " ")}</dd></div>
              <div><dt>Version</dt><dd>{manifest.meta.version}</dd></div>
              <div><dt>Ingested</dt><dd>{new Date(manifest.meta.ingested_at).toLocaleString()}</dd></div>
              <div><dt>Compiled rules</dt><dd>{manifest.meta.total_rules}</dd></div>
            </dl>

            <div className="content-stack">
              <DisplayGroup title="Code checks" code="A1" description="Rules available to local pre-push scanning.">
                {buckets.A1.length ? buckets.A1.map((rule) => <article className="detail-rule" key={rule.id}><div className="detail-rule-title"><h3>{rule.rule_name}</h3><span className="data-mono">{rule.id} · {rule.logic}</span></div><pre>{rule.pattern}</pre><p>{rule.remediation}</p></article>) : <p className="empty-state">No code checks in this source.</p>}
              </DisplayGroup>
              <DisplayGroup title="Operator checks" code="A2" description="Questions and instructions that require human verification.">
                {buckets.A2.length ? buckets.A2.map((rule) => <article className="detail-rule" key={rule.id}><div className="detail-rule-title"><h3>{rule.rule_name}</h3><span className="data-mono">{rule.id}</span></div><p className="detail-question">{rule.verification_question}</p><p>{rule.instructions}</p><p className="muted">Remediation: {rule.remediation}</p></article>) : <p className="empty-state">No operator checks in this source.</p>}
              </DisplayGroup>
              <DisplayGroup title="Infrastructure metadata" code="B" description="Structured settings represented by this source.">
                {buckets.B.length ? <div className="table-scroll"><table className="data-table"><thead><tr><th>Rule</th><th>Setting</th><th>Value</th><th>Scope</th></tr></thead><tbody>{buckets.B.map((rule) => <tr key={rule.id}><td>{rule.rule_name}<small className="block data-mono muted">{rule.id}</small></td><td className="data-mono">{rule.key}</td><td>{String(rule.value)}</td><td>{rule.impact_radius.replaceAll("_", " ")}</td></tr>)}</tbody></table></div> : <p className="empty-state">No infrastructure metadata in this source.</p>}
              </DisplayGroup>
              <DisplayGroup title="Semantic guidance" code="C" description="Policy statements that preserve explanatory context.">
                {buckets.C.length ? buckets.C.map((rule) => <article className="detail-rule" key={rule.id}><div className="detail-rule-title"><h3>{rule.rule_name}</h3><span className="data-mono">{rule.id}</span></div><p>{rule.summary}</p></article>) : <p className="empty-state">No semantic guidance in this source.</p>}
              </DisplayGroup>
            </div>
          </div>
        </>
      ) : <p className="empty-state">This source did not return a manifest.</p>}
    </main>
  );
}
