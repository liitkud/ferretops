"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LoaderCircle, Send, ShieldCheck } from "lucide-react";
import { apiClient, type GovernanceManifest, type ValidationResult, type ValidateResponse } from "@/services/api";

type Rule = { id: string; rule_name: string; bucket: string };

function verdictStyle(verdict: ValidationResult["verdict"]) {
  return verdict === "LOW" ? "status status-pass" : verdict === "MID" ? "status status-review" : "status status-block";
}

export default function ValidatePage() {
  const [manifest, setManifest] = useState<GovernanceManifest | null>(null);
  const [ruleId, setRuleId] = useState("");
  const [code, setCode] = useState("");
  const [context, setContext] = useState("");
  const [loadingRules, setLoadingRules] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState<ValidateResponse | null>(null);
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    apiClient.getRules().then(setManifest).catch((cause) => setError(cause instanceof Error ? cause.message : "Could not load governance rules."))
      .finally(() => setLoadingRules(false));
    return () => { if (timer.current) clearInterval(timer.current); };
  }, []);

  const rules: Rule[] = manifest ? [
    ...manifest.buckets.A1.map((rule) => ({ id: rule.id, rule_name: rule.rule_name, bucket: "A1 · code check" })),
    ...manifest.buckets.A2.map((rule) => ({ id: rule.id, rule_name: rule.rule_name, bucket: "A2 · operator check" })),
    ...manifest.buckets.B.map((rule) => ({ id: rule.id, rule_name: rule.rule_name, bucket: "B · infrastructure" })),
    ...manifest.buckets.C.map((rule) => ({ id: rule.id, rule_name: rule.rule_name, bucket: "C · guidance" })),
  ] : [];

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!ruleId || !code.trim()) return;
    if (timer.current) clearInterval(timer.current);
    setSubmitting(true);
    setError(null);
    setResult(null);
    setSubmission(null);
    try {
      const response = await apiClient.validate({ code_snippet: code, rule_id: ruleId, context: context.trim() || undefined });
      setSubmission(response);
      timer.current = setInterval(async () => {
        try {
          const validation = await apiClient.getValidation(response.validation_id);
          setResult(validation);
          if (validation.status !== "pending" && timer.current) {
            clearInterval(timer.current);
            timer.current = null;
          }
        } catch (cause) {
          if (timer.current) clearInterval(timer.current);
          timer.current = null;
          setError(cause instanceof Error ? cause.message : "Could not load the validation verdict.");
        }
      }, 2000);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The validation request could not be sent.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-wrap">
      <header className="page-head">
        <div className="page-head-copy">
          <h1 className="page-title">Validate a change</h1>
          <p className="page-description">Check a code snippet against a compiled governance rule. This manual flow returns a backend verdict.</p>
        </div>
        <Link href="/policy" className="btn">Browse rules</Link>
      </header>

      <div className="content-stack validate-layout">
        <form className="panel" onSubmit={handleSubmit} aria-label="Manual code validation">
          <div className="panel-head"><div><h2 className="panel-title">Change details</h2><p className="panel-note">Choose a rule, then provide the relevant code or diff.</p></div></div>
          <div className="panel-body form-stack">
            <div>
              <label className="field-label" htmlFor="rule-id">Governance rule</label>
              <select id="rule-id" className="field-control" value={ruleId} onChange={(event) => setRuleId(event.target.value)} required disabled={loadingRules || rules.length === 0}>
                <option value="">{loadingRules ? "Loading rules…" : rules.length ? "Choose a rule" : "No rules available"}</option>
                {rules.map((rule) => <option key={rule.id} value={rule.id}>{rule.bucket} — {rule.rule_name} ({rule.id})</option>)}
              </select>
              <p className="field-hint">The selected rule is sent with your validation request.</p>
            </div>
            <div>
              <label className="field-label" htmlFor="code-snippet">Code or diff</label>
              <textarea id="code-snippet" className="field-control" value={code} onChange={(event) => setCode(event.target.value)} required placeholder="Paste the code or diff to evaluate." />
            </div>
            <div>
              <label className="field-label" htmlFor="validation-context">Context <span className="muted">(optional)</span></label>
              <input id="validation-context" className="field-control" value={context} onChange={(event) => setContext(event.target.value)} placeholder="Repository, file, or surrounding detail" />
            </div>
            {error && <p className="error-state" role="alert">{error}</p>}
            <div className="form-submit-row">
              <p className="field-hint">The backend may leave medium-risk results pending for operator review.</p>
              <button className="btn btn-primary" type="submit" disabled={submitting || loadingRules || rules.length === 0 || !code.trim()}>{submitting ? <LoaderCircle size={15} className="animate-spin" /> : <Send size={15} />} Submit validation</button>
            </div>
          </div>
        </form>

        <aside className="panel validation-result" aria-live="polite">
          <div className="panel-head"><div><h2 className="panel-title">Verdict</h2><p className="panel-note">The result and reasoning returned by the API.</p></div></div>
          {!submission ? (
            <div className="empty-state"><ShieldCheck size={24} className="result-icon" /><p>Submit a change to see its validation result here.</p></div>
          ) : result ? (
            <div className="panel-body form-stack">
              <div className="result-identity"><span className={verdictStyle(result.verdict)}>{result.verdict} risk</span><span className="status status-neutral">{result.status}</span></div>
              <p className="verdict-reason">{result.reasoning || "The API returned no additional reasoning."}</p>
              <dl className="result-meta"><div><dt>Validation ID</dt><dd className="data-mono">{result.validation_id}</dd></div><div><dt>Created</dt><dd>{new Date(result.created_at).toLocaleString()}</dd></div><div><dt>Verdict record</dt><dd>{result.activity_logged ? "Logged" : "Not logged"}</dd></div></dl>
              {result.status === "pending" && <p className="field-hint">This result is awaiting an operator decision. It will appear in the Overview review queue.</p>}
            </div>
          ) : (
            <div className="panel-body form-stack"><span className="status status-review"><LoaderCircle size={13} className="animate-spin" /> Waiting for verdict</span><p className="muted">Validation {submission.validation_id} was accepted. Checking for its result…</p>{error && <p className="error-state" role="alert">{error}</p>}</div>
          )}
        </aside>
      </div>
    </main>
  );
}
