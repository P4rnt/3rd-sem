import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./public-pages.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL("https://p4rnt.github.io/3rd-sem/"),
  title: "Bihar SBTE Mechanical Sem III — 9 course maps | 3rd-sem",
  description:
    "Browse nine free, unit-wise course maps for Bihar SBTE Diploma Mechanical Semester III. Search by code, open source references, and check the current syllabus.",
  alternates: { canonical: "https://p4rnt.github.io/3rd-sem/" },
  openGraph: {
    title: "Bihar SBTE Mechanical Sem III — 9 course maps",
    description:
      "Nine free, unit-wise course maps for the Bihar SBTE Diploma Mechanical Semester III pilot.",
    url: "https://p4rnt.github.io/3rd-sem/",
    siteName: "3rd-sem",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Bihar SBTE Mechanical Sem III — 9 course maps",
    description:
      "Browse nine free, unit-wise course maps from the 3rd-sem pilot.",
  },
  applicationName: "3rd-sem",
  manifest: `${basePath}/manifest.webmanifest`,
  icons: {
    icon: `${basePath}/icon.svg`,
    apple: `${basePath}/apple-touch-icon.png`,
  },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "3rd-sem" },
};
export const viewport: Viewport = {
  themeColor: "#F85326",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
