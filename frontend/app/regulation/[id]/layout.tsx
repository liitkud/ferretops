import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Policy source details",
  description: "Inspect compiled rules from an ingested policy source.",
  openGraph: {
    title: "Policy source details | FerretOPS",
    description: "Inspect compiled rules from an ingested policy source.",
  },
};

export default function RegulationDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
