"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, RefreshCw, Upload } from "lucide-react";
import { apiClient, type GovernanceManifest, type RegulationSummary } from "@/services/api";

const groups = [
  { key: "A1", title: "Code checks", detail: "Scannable rules used by the CLI.", getName: (item: GovernanceManifest["buckets"]["A1"][number]) => item.rule_name, getDetail: (item: GovernanceManifest["buckets"]["A1"][number]) => item.logic },
  { key: "A2", title: "Operator checks", detail: "Questions that need a person to verify.", getName: (item: GovernanceManifest["buckets"]["A2"][number]) => item.rule_name, getDetail: (item: GovernanceManifest["buckets"]["A2"][number]) => item.verification_question },
  { key: "B", title: "Infrastructure metadata", detail: "Configuration values compiled from policy.", getName: (item: GovernanceManifest["buckets"]["B"][number]) => item.rule_name, getDetail: (item: GovernanceManifest["buckets"]["B"][number]) => `${item.key}: ${String(item.value)}` },
  { key: "C", title: "Semantic guidance", detail: "Policy guidance that keeps human context.", getName: (item: GovernanceManifest["buckets"]["C"][number]) => item.rule_name, getDetail: (item: GovernanceManifest["buckets"]["C"][number]) => item.summary },
] as const;

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? "Date unavailable" : date.toLocaleDateString(undefined, { dateStyle: "medium" });
}

export default function PolicyDashboardPage() {
  const [manifest, setManifest] = useState<GovernanceManifest | null>(null);
  const [regulations, setRegulations] = useState<RegulationSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setRefreshing(true);
    setError(null);
    try {
      const [rules, sources] = await Promise.all([apiClient.getRules(), apiClient.getRegulations()]);
      setManifest(rules);
      setRegulations(sources);
    } catch (cause) {
      setManifest(null);
      setRegulations([]);
      setError(cause instanceof Error ? cause.message : "Could not load policies from the backend.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  return (
    <main className="page-wrap">
      <header className="page-head">
        <div className="page-head-copy">
          <h1 className="page-title">Policies &amp; rules</h1>
          <p className="page-description">Browse ingested sources and the rules compiled from them. Each bucket describes how a rule can be checked.</p>
        </div>
        <div className="page-actions">
          <button className="btn" type="button" onClick={() => void load()} disabled={refreshing} aria-label="Refresh policies and rules"><RefreshCw size={15} className={refreshing ? "animate-spin" : ""} /> Refresh</button>
          <Link className="btn btn-primary" href="/upload"><Upload size={15} /> Add policy</Link>
        </div>
      </header>

      <div className="content-stack">
        {error && <div className="error-state" role="alert">Could not load policy data: {error}</div>}
        {loading ? <p className="empty-state" aria-busy="true">Loading policies and compiled rules…</p> : manifest ? (
          <>
            <section className="summary-strip" aria-label="Compiled rule counts">
              <div className="summary-item"><span className="summary-value">{manifest.meta.total_rules}</span><span className="summary-label">Rules in this manifest</span></div>
              {(["A1", "A2", "B", "C"] as const).map((bucket) => <div className="summary-item" key={bucket}><span className="summary-value">{manifest.buckets[bucket].length}</span><span className="summary-label">{bucket} rules</span></div>)}
            </section>

            <section aria-labelledby="rules-heading">
              <div className="section-heading"><div><h2 id="rules-heading">Compiled rule buckets</h2><p>Source: {manifest.meta.source_name} · version {manifest.meta.version}</p></div></div>
              <div className="rule-groups">
                {groups.map((group) => {
                  const items = manifest.buckets[group.key];
                  return (
                    <section className="rule-group" key={group.key} aria-label={`${group.key} ${group.title}`}>
                      <div className="rule-group-head">
                        <div><h3 className="panel-title">{group.title}</h3><p className="panel-note">{group.detail}</p></div>
                        <span className="status status-neutral">{group.key} · {items.length}</span>
                      </div>
                      <div className="rule-list">
                        {items.length === 0 ? <p className="empty-state">No rules in this bucket.</p> : items.map((item) => (
                          <article className="rule-row" key={item.id}>
                            <h4 className="rule-name">{group.getName(item as never)}</h4>
                            <div className="rule-detail"><span className="data-mono">{item.id}</span><span>{group.getDetail(item as never)}</span></div>
                          </article>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </section>
          </>
        ) : <p className="empty-state">No compiled rule manifest is available.</p>}

        <section className="panel" aria-labelledby="sources-heading">
          <div className="panel-head">
            <div><h2 className="panel-title" id="sources-heading">Policy sources</h2><p className="panel-note">Documents returned by the ingestion API.</p></div>
            <span className="status status-neutral">{regulations.length} sources</span>
          </div>
          {loading ? <p className="empty-state">Loading policy sources…</p> : regulations.length === 0 ? (
            <div className="empty-state">No policy sources yet. Add a document to begin compiling rules.<p><Link className="btn btn-primary mt-4" href="/upload"><Upload size={14} /> Upload a policy</Link></p></div>
          ) : (
            <ul className="source-list">
              {regulations.map((source) => (
                <li key={source.id}>
                  <Link className="source-link" href={`/regulation/${encodeURIComponent(source.id)}`}>
                    <span className="source-main"><strong>{source.source_name}</strong><span>{source.source_type.replaceAll("_", " ")} · v{source.version} · ingested {formatDate(source.ingested_at)}</span></span>
                    <span className="data-mono">{source.id}</span><ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
