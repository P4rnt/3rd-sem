import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./public-pages.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const ibmPlexSans = localFont({
  src: "../../public/fonts/ibm-plex-sans-latin-wght-normal.woff2",
  variable: "--font-ibm-plex-sans",
  weight: "100 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://p4rnt.github.io/3rd-sem/"),
  title: "3rd-sem | Apna syllabus. Apni raftaar.",
  description:
    "An independent learning project for school classes, JEE, NEET and diploma learners. Browse the live Semester III Mechanical syllabus maps, check a PDF outline, or try a local video-lesson draft.",
  alternates: { canonical: "https://p4rnt.github.io/3rd-sem/" },
  openGraph: {
    title: "3rd-sem | Apna syllabus. Apni raftaar.",
    description:
      "An independent study resource for school, JEE, NEET and diploma learners. See which syllabus maps and browser-local tools are available today.",
    url: "https://p4rnt.github.io/3rd-sem/",
    siteName: "3rd-sem",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "3rd-sem | Apna syllabus. Apni raftaar.",
    description:
      "Independent syllabus maps and study starts for school classes, JEE, NEET and diploma learners. See what is live before you begin.",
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
  themeColor: "#C83D1C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={ibmPlexSans.variable}>{children}</body>
    </html>
  );
}
