import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add a policy source",
  description: "Upload a policy document and follow its ingestion progress.",
  openGraph: {
    title: "Add a policy source | FerretOPS",
    description: "Upload a policy document and follow its ingestion progress.",
  },
};

export default function UploadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
