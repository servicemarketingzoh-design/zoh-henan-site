import type { Metadata } from "next";
import { faq } from "@/lib/faq";

const BASE_URL = "https://www.zoh-henan.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "FAQ – Questions fréquentes | Zoh-Henan Immobilier",
    description:
      "Toutes les réponses sur Zoh-Henan Immobilier, la Cité Prestige de Bingerville, nos villas, le financement et les garanties juridiques.",
    alternates: {
      canonical: `${BASE_URL}/${locale}/faq`,
      languages: {
        fr: `${BASE_URL}/fr/faq`,
        en: `${BASE_URL}/en/faq`,
        "x-default": `${BASE_URL}/fr/faq`,
      },
    },
  };
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.reponse },
  })),
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {children}
    </>
  );
}
