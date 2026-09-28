import Link from "next/link";
import { ArrowRight, ClipboardList, ScanSearch, ShieldCheck, UserRoundCheck } from "lucide-react";
import { BrandMark } from "@/components/ui/Sidebar";

const steps = [
  { icon: ClipboardList, title: "Bring in policy", detail: "Upload a PDF, Markdown, or text document." },
  { icon: ShieldCheck, title: "Compile rules", detail: "The backend sorts rules into four governance buckets." },
  { icon: ScanSearch, title: "Check changes", detail: "The pg CLI checks staged code before it is pushed." },
  { icon: UserRoundCheck, title: "Resolve uncertainty", detail: "Medium-risk decisions can wait for operator review." },
  { icon: ShieldCheck, title: "Keep the verdict", detail: "Structured decisions are retained for audit." },
];

export default function LandingPage() {
  return (
    <main className="landing-wrap">
      <nav className="landing-nav" aria-label="Public navigation">
        <Link href="/" className="brand-lockup" aria-label="FerretOPS home">
          <BrandMark />
          <span className="brand-name">FerretOPS</span>
        </Link>
        <Link href="/dashboard" className="btn btn-primary">Open workspace <ArrowRight size={15} /></Link>
      </nav>

      <section className="landing-hero">
        <div>
          <h1 className="landing-title">Make policy part of the push.</h1>
          <p className="landing-lede">FerretOPS turns policy documents into rules that travel with code changes. Local checks catch scannable issues early; uncertain findings move to backend validation and operator review.</p>
          <div className="landing-actions">
            <Link href="/dashboard" className="btn btn-primary">Open operations <ArrowRight size={15} /></Link>
            <Link href="/policy" className="btn">Browse policy rules</Link>
          </div>
        </div>
        <ol className="process-card" aria-label="FerretOPS policy workflow">
          {steps.map(({ icon: Icon, title, detail }) => (
            <li className="process-row" key={title}>
              <span className="process-node" aria-hidden="true"><Icon size={12} /></span>
              <span className="process-copy"><strong>{title}</strong><span>{detail}</span></span>
            </li>
          ))}
        </ol>
      </section>

      <section className="landing-section">
        <h2>One connected path</h2>
        <p>Policy intake, rule compilation, pre-push checks, backend validation, and human decisions share a record. Operators can inspect policy sources and compiled rules, while developers can run a manual validation from the workspace.</p>
      </section>
      <section className="landing-section">
        <h2>Built around clear decisions</h2>
        <p>Rules are grouped as scannable code checks, actionable questions, infrastructure metadata, and semantic guidance. The interface surfaces the returned status and reasoning so people can understand what needs attention.</p>
      </section>
      <section className="landing-section">
        <h2>Start with the workflow</h2>
        <p>Upload a policy to see its ingestion progress and compiled rules. Then use the pg CLI or the manual validator to check a change against an active rule.</p>
      </section>

      <footer className="landing-footer"><span>FerretOPS · Policy operations</span><Link href="/upload">Add a policy <ArrowRight size={12} /></Link></footer>
    </main>
  );
}
