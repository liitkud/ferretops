"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Check, FileText, LoaderCircle, Upload } from "lucide-react";
import { apiClient, type IngestResponse } from "@/services/api";

export default function UploadPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<IngestResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submitFile = async (file?: File) => {
    if (!file) return;
    setError(null);
    setResult(null);
    setUploading(true);
    try {
      setResult(await apiClient.ingest(file));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The policy document could not be uploaded.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <main className="page-wrap">
      <header className="page-head">
        <div className="page-head-copy">
          <h1 className="page-title">Add a policy source</h1>
          <p className="page-description">Upload a policy document to start extraction and rule categorization.</p>
        </div>
        <Link className="btn" href="/policy">View policies</Link>
      </header>

      <div className="upload-layout">
        <section className="panel" aria-labelledby="upload-heading">
          <div className="panel-head"><div><h2 className="panel-title" id="upload-heading">Choose a document</h2><p className="panel-note">PDF, Markdown, or plain text.</p></div></div>
          <div className="panel-body">
            <input ref={inputRef} type="file" accept=".pdf,.md,.markdown,.txt,application/pdf,text/plain,text/markdown" className="sr-only" aria-label="Choose a policy document" onChange={(event) => { void submitFile(event.target.files?.[0]); event.currentTarget.value = ""; }} />
            <button
              type="button"
              className="upload-zone w-full"
              data-active={dragging}
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => { event.preventDefault(); setDragging(false); void submitFile(event.dataTransfer.files[0]); }}
              aria-label="Choose or drop a policy document"
            >
              <span className="upload-content">
                {uploading ? <LoaderCircle className="upload-symbol animate-spin" size={30} aria-hidden="true" /> : <Upload className="upload-symbol" size={30} aria-hidden="true" />}
                <strong>{uploading ? "Sending document…" : dragging ? "Drop the policy document" : "Drop a document here or browse files"}</strong>
                <span>Accepted formats: PDF, Markdown, and text</span>
              </span>
            </button>

            {error && <p className="error-state mt-4" role="alert">Upload failed: {error}</p>}
            {result && (
              <div className="upload-result mt-4" role="status">
                <span className="result-check"><Check size={16} aria-hidden="true" /></span>
                <div><strong>Ingestion started</strong><span className="data-mono block mt-1">Task {result.task_id}</span></div>
                <Link className="btn ml-auto" href={`/ingest/${encodeURIComponent(result.task_id)}`}>Follow progress</Link>
              </div>
            )}
          </div>
        </section>

        <aside className="upload-aside">
          <section className="panel">
            <div className="panel-head"><div><h2 className="panel-title">What happens next</h2><p className="panel-note">The backend reports progress as each stage completes.</p></div></div>
            <div className="panel-body upload-steps">
              <p><span>1</span><strong>Extract text</strong></p>
              <p><span>2</span><strong>Compare with existing rules</strong></p>
              <p><span>3</span><strong>Compact duplicate content</strong></p>
              <p><span>4</span><strong>Categorize rules</strong></p>
              <p className="muted">When ingestion finishes, find the source and its rules under Policies.</p>
            </div>
          </section>
          <p className="upload-footnote"><FileText size={14} /> Only upload a document you are authorized to process.</p>
        </aside>
      </div>
    </main>
  );
}
