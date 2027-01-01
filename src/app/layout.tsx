import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Prashant's 2026 Wrapped — Personal Progress Diary",
  description: "Personal progress diary, year wrapped, and goal tracker for Prashant Kumar — Mechanical Engineering, GP Muzaffarpur",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050510",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
