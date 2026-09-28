import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Validate a change",
  description: "Check a code snippet against a compiled governance rule.",
  openGraph: {
    title: "Validate a change | FerretOPS",
    description: "Check a code snippet against a compiled governance rule.",
  },
};

export default function ValidateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
