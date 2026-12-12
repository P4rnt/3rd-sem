import type { Metadata } from "next";
import DesignOptionsClient from "./DesignOptionsClient";

export const metadata: Metadata = {
  title: "Choose page designs · 3rd-sem",
  robots: { index: false, follow: false },
};

export default function DesignPreviewPage() {
  return <DesignOptionsClient />;
}
