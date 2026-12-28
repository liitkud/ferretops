import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Self-host FerretOps" };

export default function ResetPage() {
  redirect("/docs");
}
