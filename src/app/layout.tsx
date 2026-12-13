import type { Metadata, Viewport } from "next";
import { AuthProvider } from "@/lib/supabase/auth-provider";
import "./brand-tokens.css";
import "./globals.css";
import "./public-pages.css";
import "./app-system.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL("https://p4rnt.github.io/3rd-sem/"),
  title: "3rd-sem | Padho. Seekho. Aage badho.",
  description:
    "A student-first learning platform for Diploma, school boards, JEE and NEET. Nine Bihar SBTE Mechanical Semester III course maps are live; other tracks are planned. Independent project, not the official board website.",
  alternates: { canonical: "https://p4rnt.github.io/3rd-sem/" },
  openGraph: {
    title: "Padho. Seekho. Aage badho. | 3rd-sem",
    description:
      "Syllabus-led study paths for Diploma, school boards, JEE and NEET learners. Nine Bihar SBTE Mechanical Semester III maps are live.",
    url: "https://p4rnt.github.io/3rd-sem/",
    siteName: "3rd-sem",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Padho. Seekho. Aage badho. | 3rd-sem",
    description:
      "Diploma, school boards, JEE and NEET study paths. Nine SBTE Bihar Mechanical Semester III maps are live.",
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
  themeColor: "#6B4ECD",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
