import type { Metadata } from "next";

const siteUrl = "https://p4rnt.github.io/3rd-sem";

export function publicPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = `${siteUrl}${path.endsWith("/") ? path : `${path}/`}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "3rd-sem",
      type: "website",
    },
    twitter: { card: "summary", title, description },
  };
}
