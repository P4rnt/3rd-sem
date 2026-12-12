import type { Metadata, Viewport } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "3rd-sem — A clearer way to find your learning path",
  description:
    "A thoughtful learning platform with clear course maps, starting with SBTE Bihar Diploma Mechanical Semester III.",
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
