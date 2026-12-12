import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./public-pages.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "3rd-sem — A learning home for every next step",
  description:
    "Source-aware course maps for school, entrance, diploma, and future college learners, starting with the Bihar SBTE Mechanical Semester III pilot.",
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
