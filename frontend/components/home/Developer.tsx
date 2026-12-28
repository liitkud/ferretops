import Link from "next/link";
import { Terminal } from "lucide-react";

export default function Developer() {
  return (
    <section className="border-y-hair border-line-100 bg-bg-100">
      <div className="mx-auto flex max-w-[75rem] flex-wrap items-center gap-14 px-6 py-24">
        <div className="flex min-w-0 flex-[1_1_23.75rem] flex-col gap-5">
          <h2 className="m-0 text-balance font-heading text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.02em]">
            Check staged changes before a push.
          </h2>
          <p className="m-0 text-pretty text-base leading-[1.625rem] text-ink-200">
            The pg CLI runs local checks and can send uncertain findings to the FerretOps API for validation. Install a
            pre-push hook with the CLI after configuring its backend URL.
          </p>
          <Link href="/docs" className="fo-btn fo-btn--secondary h-11 w-fit no-underline">
            Read the self-host setup guide
          </Link>
        </div>
        <div className="min-w-0 flex-[1_1_32.5rem] overflow-hidden rounded-xl border-hair border-line-100 bg-bg-inset">
          <div className="flex items-center gap-2 border-b-hair border-line-100 px-4 py-3 font-mono text-[0.75rem] text-ink-300">
            <Terminal className="size-4" strokeWidth={1.5} aria-hidden="true" />
            command reference
          </div>
          <pre className="m-0 overflow-x-auto p-5 font-mono text-[0.8125rem] leading-[1.375rem] text-ink-200">
            <span className="text-fur-text">$</span> pg scan{"\n"}
            <span className="text-ink-300">Scan staged changes for violations.</span>{"\n\n"}
            <span className="text-fur-text">$</span> pg install{"\n"}
            <span className="text-ink-300">Install a git pre-push hook.</span>
          </pre>
        </div>
      </div>
    </section>
  );
}
