import Link from "next/link";

export default function SignInFlow() {
  return (
    <div className="au-col">
      <div className="flex flex-col gap-2">
        <h1>Self-host FerretOps</h1>
        <p className="lead">FerretOps does not provide hosted accounts. Deploy the app on infrastructure you operate.</p>
      </div>
      <div className="au-card">
        <Link className="btn btn-p w" href="/docs">
          Read the setup guide
        </Link>
        <Link className="btn btn-s w" href="/security">
          Deployment and data
        </Link>
      </div>
      <p className="m-0 text-center text-sm text-ink-300">
        Already running a private deployment? Open its app URL directly.
      </p>
    </div>
  );
}
