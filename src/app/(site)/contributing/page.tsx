import type { Metadata } from "next";
import { ContributingClient } from "@/components/ContributingClient";

export const metadata: Metadata = {
  title: "Contributing",
  description:
    "How to contribute curated AI design standards and live interactive demos to Design Codex.",
};

export default function ContributingPage() {
  return <ContributingClient />;
}
