import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { etkinliklerAPI } from "../../../lib/api";
import { EtkinlikDetayContent } from "../../components/etkinlik/EtkinlikDetayContent";

function ArticleStructuredData({ etkinlik }: { etkinlik: any }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: etkinlik.title,
    description: etkinlik.text.substring(0, 160),
    image: `https://karacalilik.com${etkinlik.img}`,
    datePublished: etkinlik.date,
    author: {
      "@type": "Organization",
      name: "Karaçalılık Çerkes Derneği",
    },
    publisher: {
      "@type": "Organization",
      name: "Karaçalılık Çerkes Derneği",
      logo: {
        "@type": "ImageObject",
        url: "https://karacalilik.com/images/logo-yazisiz-yesil.png",
      },
    },
    keywords: etkinlik.keywords?.join(", ") || "",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Helper function to strip HTML tags
function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").substring(0, 160);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  let etkinlik = null;
  
  try {
    const response = await etkinliklerAPI.getBySlug(slug);
    if (response.success) {
      etkinlik = response.data;
    }
  } catch (error: any) {
    // 404 hatası beklenen bir durum, sessizce handle ediyoruz
    if (error?.response?.status !== 404) {
      console.error("Error fetching etkinlik:", error);
    }
  }

  if (!etkinlik) {
    return {
      title: "Etkinlik Bulunamadı",
    };
  }

  const description = stripHtml(etkinlik.text);

  return {
    title: `${etkinlik.title} | Karaçalılık Çerkes Derneği`,
    description: description + "...",
    openGraph: {
      title: `${etkinlik.title} | Karaçalılık Çerkes Derneği`,
      description: description + "...",
      images: [etkinlik.img],
      type: "article",
      publishedTime: etkinlik.date,
    },
    keywords: etkinlik.keywords || [],
  };
}

export default async function EtkinlikDetay({ params }: PageProps) {
  const { slug } = await params;
  let etkinlik = null;
  
  try {
    const response = await etkinliklerAPI.getBySlug(slug);
    if (response.success) {
      etkinlik = response.data;
    }
  } catch (error: any) {
    // 404 hatası beklenen bir durum, sessizce handle ediyoruz
    if (error?.response?.status !== 404) {
      console.error("Error fetching etkinlik:", error);
    }
  }

  if (!etkinlik) {
    notFound();
  }

  // Diğer etkinlikleri getir (mevcut etkinlik hariç, son 3)
  let digerEtkinlikler: any[] = [];
  try {
    const allResponse = await etkinliklerAPI.getAll();
    if (allResponse.success) {
      digerEtkinlikler = allResponse.data
        .filter((e: any) => e._id !== etkinlik._id)
        .slice(0, 3);
    }
  } catch (error: any) {
    // Build sırasında backend çalışmıyor olabilir, bu normal
    if (process.env.NODE_ENV !== "production" && !process.env.NEXT_PHASE?.includes("build")) {
      console.error("Error fetching other etkinlikler:", error);
    }
  }

  return (
    <>
      <ArticleStructuredData etkinlik={etkinlik} />
      <EtkinlikDetayContent etkinlik={etkinlik} digerEtkinlikler={digerEtkinlikler} />
    </>
  );
}

