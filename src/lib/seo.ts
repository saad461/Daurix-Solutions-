import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: "website" | "article";
  images?: Array<{ url: string; alt: string; width?: number; height?: number }>;
  noIndex?: boolean;
}

export function getAbsoluteUrl(path = "/"): string {
  const base = siteConfig.baseUrl.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogType = "website",
  images,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const resolvedOgTitle = ogTitle || `${title} | ${siteConfig.name}`;
  const resolvedOgDescription = ogDescription || description;
  const resolvedUrl = getAbsoluteUrl(canonicalPath);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: resolvedUrl,
      siteName: siteConfig.name,
      locale: "en_US",
      type: ogType,
      ...(images && images.length > 0 ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      creator: siteConfig.twitterHandle,
      ...(images && images.length > 0 ? { images: images.map((img) => img.url) } : {}),
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}
