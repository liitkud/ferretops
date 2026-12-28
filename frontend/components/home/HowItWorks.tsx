import { FileText, GitBranch, UserRoundCheck } from "lucide-react";

const STEPS = [
  {
    title: "Ingest policy documents",
    body: "Send a policy document to the API. FerretOps extracts text and processes its requirements.",
    Icon: FileText,
  },
  {
    title: "Scan local changes",
    body: "The pg CLI checks staged changes before a push. Findings that need more context can be sent to the API for validation.",
    Icon: GitBranch,
  },
  {
    title: "Review uncertain findings",
    body: "A reviewer can inspect findings that need a human decision. The backend records a structured verdict.",
    Icon: UserRoundCheck,
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto flex w-full max-w-[75rem] scroll-mt-6 flex-col gap-8 px-6 pb-24 pt-16">
      <div className="flex max-w-[44rem] flex-col gap-3">
        <h2 className="m-0 text-balance font-heading text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.02em]">
          A self-hosted policy review workflow
        </h2>
        <p className="m-0 text-pretty text-base leading-[1.625rem] text-ink-200">
          Run the app and API yourself. Use the CLI for local checks and the app for policy ingestion and review.
        </p>
      </div>
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(16rem,100%),1fr))] gap-4 p-0">
        {STEPS.map(({ title, body, Icon }, i) => (
          <li key={title} className="fo-panel flex flex-col gap-4">
            <div className="flex items-center gap-3 text-fur-text">
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-5" />
              <span className="fo-mono text-xs">0{i + 1}</span>
            </div>
            <h3 className="m-0 text-[1.0625rem] font-semibold">{title}</h3>
            <p className="m-0 text-sm leading-6 text-pretty text-ink-200">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
