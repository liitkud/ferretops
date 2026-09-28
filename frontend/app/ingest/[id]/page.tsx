"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, LoaderCircle, RefreshCw } from "lucide-react";
import { apiClient, type IngestStatus } from "@/services/api";

const stages = [
  { id: "extracting", label: "Extract text" },
  { id: "comparing", label: "Compare existing rules" },
  { id: "compacting", label: "Compact and deduplicate" },
  { id: "categorizing", label: "Categorize rules" },
] as const;

export default function IngestStatusPage() {
  const params = useParams<{ id: string }>();
  const taskId = params?.id ?? "";
  const [status, setStatus] = useState<IngestStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!taskId) return;
    setError(null);
    try { setStatus(await apiClient.getIngestStatus(taskId)); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load ingestion progress."); }
    finally { setLoading(false); }
  }, [taskId]);

  useEffect(() => {
    let stopped = false;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const poll = async () => {
      if (!taskId || stopped) return;
      try {
        const next = await apiClient.getIngestStatus(taskId);
        if (stopped) return;
        setStatus(next);
        setError(null);
        if (next.status !== "complete" && next.status !== "failed") timeout = setTimeout(poll, 2000);
      } catch (cause) {
        if (stopped) return;
        setError(cause instanceof Error ? cause.message : "Could not load ingestion progress.");
      } finally { if (!stopped) setLoading(false); }
    };
    void poll();
    return () => { stopped = true; if (timeout) clearTimeout(timeout); };
  }, [taskId]);

  const stageIndex = status?.status === "complete" ? stages.length : stages.findIndex((stage) => stage.id === status?.status);
  const failed = status?.status === "failed";
  const complete = status?.status === "complete";

  return (
    <main className="page-wrap">
      <Link href="/upload" className="back-link"><ArrowLeft size={15} /> Add another policy</Link>
      <header className="page-head ingest-head">
        <div className="page-head-copy"><h1 className="page-title">Policy ingestion</h1><p className="page-description">Follow the stages reported by the backend for this document.</p></div>
        <span className={`status ${failed ? "status-block" : complete ? "status-pass" : "status-review"}`}>{loading && !status ? "Loading" : status?.status ?? "Unavailable"}</span>
      </header>
      <div className="content-stack">
        <section className="panel">
          <div className="panel-head"><div><h2 className="panel-title">Ingestion task</h2><p className="panel-note data-mono">{taskId}</p></div><button className="btn btn-quiet" type="button" onClick={() => void refresh()} aria-label="Retry loading ingestion status"><RefreshCw size={15} /></button></div>
          {error && <p className="error-state m-4" role="alert">Could not load progress: {error} <button className="btn ml-3" onClick={() => void refresh()}>Retry</button></p>}
          <div className="panel-body">
            {status ? <>
              <div className="ingest-progress-label"><strong>{status.current_stage}</strong><span className="data-mono">{status.progress_pct}%</span></div>
              <div className="progress-track" role="progressbar" aria-valuenow={status.progress_pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Ingestion progress: ${status.current_stage}`}><div className="progress-value" style={{ transform: `scaleX(${Math.max(0, Math.min(100, status.progress_pct)) / 100})` }} /></div>
              <ol className="ingest-stages">{stages.map((stage, index) => {
                const done = complete || (!failed && index < stageIndex);
                const active = !complete && !failed && index === stageIndex;
                return <li key={stage.id} data-state={done ? "done" : active ? "active" : "upcoming"}><span>{done ? <Check size={13} /> : active ? <LoaderCircle size={13} className="animate-spin" /> : index + 1}</span><strong>{stage.label}</strong></li>;
              })}</ol>
              {complete && <div className="completion-note"><Check size={17} /><span>Ingestion is complete. The policy source and compiled rules are available in Policies.</span><Link className="btn" href="/policy">Open policies</Link></div>}
              {failed && <p className="error-state mt-5" role="status">Ingestion failed. Review the backend task details or upload the document again.</p>}
            </> : !error && <p className="empty-state">Waiting for the ingestion task status…</p>}
          </div>
        </section>
      </div>
    </main>
  );
}
