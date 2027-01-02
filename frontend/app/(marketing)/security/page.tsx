import Link from "next/link";
import { Database, Server, Waypoints } from "lucide-react";
import { marketingMetadata } from "@/components/marketing/metadata";

export const metadata = marketingMetadata({
  title: "Deployment and data",
  description: "How the self-hosted FerretOps app is deployed and where its services run.",
  path: "/security",
});

const CARDS = [
  {
    icon: Server,
    title: "You operate the stack",
    body: "The frontend, API, and PostgreSQL database run in your Compose environment. You choose the host, network access, backups, and update schedule.",
  },
  {
    icon: Database,
    title: "The database stays with your deployment",
    body: "The Compose setup stores PostgreSQL data in a persistent volume and keeps the database on the private app network. The sample stack does not publish its database port.",
  },
  {
    icon: Waypoints,
    title: "External providers are optional",
    body: "LLM integrations are configured by the operator. If enabled, data sent for a model request leaves the host for the provider you configure; check that provider’s terms and data controls.",
  },
];

const SECTION_H2 = "m-0 font-heading text-[clamp(1.625rem,2.8vw,2.25rem)] leading-[1.15] font-bold text-balance tracking-[-0.02em]";

export default function SecurityPage() {
  return (
    <main>
      <section className="mx-auto flex w-full max-w-[75rem] flex-col gap-5 px-6 pt-22 pb-16">
        <h1 className="m-0 max-w-[51.25rem] font-heading text-[clamp(2.375rem,4.6vw,3.625rem)] leading-[1.04] font-bold tracking-[-0.03em] text-balance">
          Deployment and data
        </h1>
        <p className="m-0 max-w-[40rem] text-[1.125rem] leading-7 text-pretty text-ink-200">
          FerretOps is self-hosted. The app and database run on infrastructure you operate, with optional connections to external services that you configure.
        </p>
      </section>

      <section aria-label="Deployment details" className="mx-auto grid w-full max-w-[75rem] grid-cols-[repeat(auto-fit,minmax(min(17.5rem,100%),1fr))] gap-4 px-6 pb-20">
        {CARDS.map(({ icon: Icon, title, body }) => (
          <article key={title} className="fo-panel flex flex-col gap-4">
            <Icon aria-hidden="true" strokeWidth={1.5} className="size-5 text-fur-text" />
            <h2 className="m-0 text-[1.125rem] font-semibold">{title}</h2>
            <p className="m-0 text-[0.9375rem] leading-6 text-pretty text-ink-200">{body}</p>
          </article>
        ))}
      </section>

      <section className="border-t-hair border-line-100 bg-bg-100">
        <div className="mx-auto flex max-w-[75rem] flex-col gap-5 px-6 py-16">
          <h2 className={SECTION_H2}>What this page can verify</h2>
          <p className="m-0 max-w-[48rem] text-[0.9375rem] leading-6 text-pretty text-ink-200">
            The repository includes a Compose deployment with a private service network and a persistent PostgreSQL volume. FerretOps does not currently publish independent audit reports or a hosted security program on this page. Review the source and configure your own access controls, backups, and provider settings before deploying.
          </p>
          <Link href="/docs" className="inline-flex min-h-11 items-center self-start text-sm font-medium">
            Read the self-host setup guide
          </Link>
        </div>
      </section>
    </main>
  );
}
