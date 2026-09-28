import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Operations overview",
  description: "Inspect policy sources, validation records, and pending operator reviews.",
  openGraph: {
    title: "Operations overview | FerretOPS",
    description: "Inspect policy sources, validation records, and pending operator reviews.",
  },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
