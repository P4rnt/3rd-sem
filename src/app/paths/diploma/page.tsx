import type { Metadata } from "next";
import DiplomaHubClient from "./DiplomaHubClient";

export const metadata: Metadata = {
  title: "Bihar SBTE Diploma syllabus by batch · 3rd-sem",
  description:
    "Choose a Bihar SBTE diploma admission batch, branch and semester, then verify the syllabus against the Board’s official archive.",
  alternates: {
    canonical: "https://p4rnt.github.io/3rd-sem/paths/diploma/",
  },
  openGraph: {
    title: "Bihar SBTE Diploma syllabus by batch · 3rd-sem",
    description:
      "A source-first index for Bihar SBTE diploma syllabus sessions and admission batches.",
    url: "https://p4rnt.github.io/3rd-sem/paths/diploma/",
    siteName: "3rd-sem",
    type: "website",
  },
};

export default function DiplomaHubPage() {
  return <DiplomaHubClient />;
}
