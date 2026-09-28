import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Policy ingestion",
  description: "Follow the backend ingestion stages for a policy document.",
  openGraph: {
    title: "Policy ingestion | FerretOPS",
    description: "Follow the backend ingestion stages for a policy document.",
  },
};

export default function IngestStatusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
