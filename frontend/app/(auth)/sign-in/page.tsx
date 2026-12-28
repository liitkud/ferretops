import type { Metadata } from "next";
import SignInFlow from "@/components/auth/SignInFlow";

export const metadata: Metadata = { title: "Self-host FerretOps" };

export default function SignInPage() {
  return <SignInFlow />;
}
