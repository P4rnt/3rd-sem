import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3rd-sem — Learn your syllabus, one step at a time",
  description: "A calm, syllabus-first learning space for every exam.",
  applicationName: "3rd-sem",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/3rd-sem-logo.png" },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "3rd-sem" },
};
export const viewport: Viewport = {
  themeColor: "#f8f7f2",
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
