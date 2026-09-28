import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Policies & rules",
  description: "Browse ingested policy sources and their compiled governance rules.",
  openGraph: {
    title: "Policies & rules | FerretOPS",
    description: "Browse ingested policy sources and their compiled governance rules.",
  },
};

export default function PolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
