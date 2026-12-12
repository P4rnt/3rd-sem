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
  title: "3rd-sem | Syllabus maps for school, JEE, NEET and Diploma learners",
  description:
    "Syllabus-led study paths for Class 8–12, JEE, NEET and Diploma learners. Nine Bihar SBTE Mechanical Semester III maps are live; other paths are planned. Independent project, not the official board website.",
  alternates: { canonical: "https://p4rnt.github.io/3rd-sem/" },
  openGraph: {
    title: "Syllabus maps for school, JEE, NEET and Diploma learners | 3rd-sem",
    description:
      "Nine Bihar SBTE Mechanical Semester III maps are live. School, JEE and NEET paths are planned. Independent project, not the official board website.",
    url: "https://p4rnt.github.io/3rd-sem/",
    siteName: "3rd-sem",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Syllabus maps for school, JEE, NEET and Diploma learners | 3rd-sem",
    description:
      "Nine Bihar SBTE Mechanical Semester III maps are live; school, JEE and NEET paths are planned.",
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
