import type { Metadata } from "next";

export function articleMetadata({
  title,
  description,
  slug,
  image = { url: "/og.png", alt: "Pratik Katte" },
}: {
  title: string;
  description: string;
  slug: string;
  image?: { url: string; alt: string; width?: number; height?: number };
}): Metadata {
  const url = `/writing/${slug}`;
  const preview = { title, description, images: [image] };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      ...preview,
      type: "article",
      siteName: "Pratik Katte",
      url,
    },
    twitter: { ...preview, card: "summary_large_image" },
  };
}
