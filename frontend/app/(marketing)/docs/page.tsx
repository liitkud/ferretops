import Link from "next/link";
import DocsToc, { type TocItem } from "@/components/marketing/DocsToc";
import { marketingMetadata } from "@/components/marketing/metadata";

export const metadata = marketingMetadata({
  title: "Self-host FerretOps",
  description: "Run the FerretOps app and its database on infrastructure you operate.",
  path: "/docs",
});

const TOC: TocItem[] = [
  { id: "requirements", label: "Requirements" },
  { id: "configure", label: "Configure" },
  { id: "start", label: "Start the app" },
  { id: "connect", label: "Open the app" },
];

const STEP_H2 = "m-0 text-[1.375rem] font-semibold";
const STEP_P = "m-0 text-[0.9375rem] leading-[1.625rem] text-pretty text-ink-200";

function Terminal({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <pre
      tabIndex={0}
      aria-label={label}
      className="m-0 overflow-x-auto rounded-lg border-hair border-line-100 bg-bg-inset px-4.5 py-4 font-mono text-[0.8125rem] leading-[1.375rem] text-ink-100"
    >
      {children}
    </pre>
  );
}

export default function DocsPage() {
  return (
    <div className="mx-auto flex w-full max-w-[80rem] flex-wrap gap-x-12 px-6">
      <main className="flex min-w-0 flex-[999_1_35rem] flex-wrap gap-12 pt-12 pb-24">
        <article className="flex max-w-[47.5rem] min-w-0 flex-[999_1_32.5rem] flex-col gap-7">
          <div className="flex flex-col gap-3">
            <h1 className="m-0 font-heading text-[2.5rem] leading-[1.1] font-bold tracking-[-0.02em]">
              Run FerretOps on your infrastructure
            </h1>
            <p className={STEP_P}>
              The app, API, and PostgreSQL database run as a Compose stack that you operate. The public site is a
              landing page; it does not provide hosted accounts.
            </p>
          </div>

          <section id="requirements" className="flex flex-col gap-3">
            <h2 className={STEP_H2}>1. Requirements</h2>
            <p className={STEP_P}>Install Git and Podman with a Compose provider on the host that will run FerretOps.</p>
          </section>

          <section id="configure" className="flex flex-col gap-3">
            <h2 className={STEP_H2}>2. Configure the database</h2>
            <p className={STEP_P}>
              Clone the repository, copy the example environment file, and set the PostgreSQL credentials. Keep the
              environment file private. LLM provider settings are optional.
            </p>
            <Terminal label="Clone and configure FerretOps">
              git clone https://github.com/liitkud/ferretops.git{"\n"}
              cd ferretops{"\n"}
              cp .env.example .env{"\n"}
              <span className="text-ink-300"># Edit .env and set POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB</span>
            </Terminal>
          </section>

          <section id="start" className="flex flex-col gap-3">
            <h2 className={STEP_H2}>3. Start the app</h2>
            <p className={STEP_P}>
              Compose builds the frontend and API, starts PostgreSQL, and keeps the services on a private container
              network. Put your own reverse proxy or tunnel in front of the frontend when you need remote access.
            </p>
            <Terminal label="Start FerretOps with Podman Compose">
              podman compose --env-file .env -f docker/docker-compose.yml up -d --build
            </Terminal>
          </section>

          <section id="connect" className="flex flex-col gap-3">
            <h2 className={STEP_H2}>4. Open the app</h2>
            <p className={STEP_P}>
              Route your proxy to the frontend container on port 3000 and open the `/app` path. The API and database
              stay inside the Compose network; do not publish the database port publicly.
            </p>
            <Link href="/security" className="inline-flex min-h-11 items-center self-start text-sm font-medium">
              Read the deployment and data notes
            </Link>
          </section>

          <div className="border-t-hair border-line-100 pt-6 text-sm text-ink-300">
            For source setup and development commands, see <code className="fo-mono">docs/ONBOARDING.md</code> in the
            repository.
          </div>
        </article>
        <DocsToc items={TOC} />
      </main>
    </div>
  );
}
