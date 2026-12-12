import type { Metadata } from "next";
import CatalogClient from "./CatalogClient";

export const metadata: Metadata = {
  title: "Bihar SBTE Mechanical Semester III course maps · 3rd-sem",
  description:
    "Search nine unit-wise course maps for Bihar SBTE Diploma Mechanical Semester III by course name, code, or listed assessment type.",
  alternates: {
    canonical:
      "https://p4rnt.github.io/3rd-sem/paths/diploma/bihar-sbte/mechanical/semester-iii/",
  },
  openGraph: {
    title: "Bihar SBTE Mechanical Semester III · 9 course maps",
    description:
      "Search the nine course maps in the 3rd-sem Bihar Diploma Mechanical Semester III pilot.",
    url: "https://p4rnt.github.io/3rd-sem/paths/diploma/bihar-sbte/mechanical/semester-iii/",
    siteName: "3rd-sem",
    type: "website",
  },
};

export default function DiplomaMechanicalCatalogPage() {
  return <CatalogClient />;
}
