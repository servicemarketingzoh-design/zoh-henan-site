import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import Header from "../../components/Header";
import FloatingButtons from "../../components/FloatingButtons";
import Footer from "../../components/Footer";
import { blogPosts, getBlogPost, type BlogBlock } from "@/lib/blog";

const BASE_URL = "https://www.zoh-henan.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Blog Zoh-Henan Immobilier`,
    description: post.excerpt,
    alternates: { canonical: `${BASE_URL}/${locale}/blog/${slug}` },
    openGraph: { title: post.title, description: post.excerpt, images: [`${BASE_URL}${encodeURI(post.image)}`] },
  };
}

// **texte** -> gras
function rich(text: string): ReactNode[] {
  return text.split(/(\*\*.*?\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>
    ) : (
      part
    ),
  );
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "lead":
      return (
        <p className="text-gray-900 text-[26px] leading-snug mb-10" style={{ fontFamily: "var(--font-heading)" }}>
          {rich(block.text)}
        </p>
      );
    case "h2":
      return (
        <h2 className="text-gray-900 text-[32px] font-semibold leading-tight mt-16 mb-5" style={{ fontFamily: "var(--font-heading)" }}>
          {block.text}
        </h2>
      );
    case "list":
      return (
        <ul className="space-y-3 mb-8">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-4 text-gray-600 text-[16px] leading-[1.85]">
              <span className="mt-[13px] w-1.5 h-1.5 rounded-full bg-[#006c36] flex-shrink-0" />
              <span>{rich(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="my-10 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-gray-200">
                {block.head.map((h) => (
                  <th key={h} className="py-3 pr-6 text-[11px] font-medium tracking-[0.2em] uppercase text-[#006c36]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-b border-gray-100 align-top">
                  <td className="py-4 pr-6 font-medium text-gray-900 whitespace-nowrap">{row[0]}</td>
                  <td className="py-4 pr-6 text-gray-500">{row[1]}</td>
                  <td className="py-4 text-gray-600 leading-relaxed">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "quote":
      return (
        <blockquote className="my-12 border-l-2 border-[#006c36] pl-6 text-gray-900 text-[26px] leading-snug italic" style={{ fontFamily: "var(--font-heading)" }}>
          {block.text}
        </blockquote>
      );
    default:
      return <p className="text-gray-600 text-[16px] leading-[1.85] mb-6">{rich(block.text)}</p>;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  // Article suivant : le prochain dans la liste (on revient au début en fin de liste).
  const index = blogPosts.findIndex((p) => p.slug === slug);
  const next = blogPosts.length > 1 ? blogPosts[(index + 1) % blogPosts.length] : null;
  // Tant qu'il n'y a qu'un article, on propose de découvrir les villas.
  const suggestion = next
    ? { href: `/${locale}/blog/${next.slug}`, label: "Article suivant", title: next.title, text: next.excerpt, image: next.image, cta: "Lire l'article" }
    : {
        href: `/${locale}/proprietes/cite-prestige`,
        label: "À découvrir ensuite",
        title: "Les 5 villas de la Cité Prestige, de la Saphir à la Prestige",
        text: "Plans, surfaces et prix de chaque modèle, en villa basse ou en duplex, à Bingerville.",
        image: "/images/accueil/hero-slider/VILLAS Prestige 6P vue perspective.jpg",
        cta: "Voir les villas",
      };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [`${BASE_URL}${encodeURI(post.image)}`],
    author: { "@type": "Organization", name: "Zoh-Henan Immobilier" },
    publisher: { "@type": "Organization", name: "Zoh-Henan Immobilier", logo: { "@type": "ImageObject", url: `${BASE_URL}/images/logo.png` } },
    mainEntityOfPage: `${BASE_URL}/${locale}/blog/${slug}`,
  };

  return (
    <>
      <Header />
      <FloatingButtons />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <main className="min-h-screen pt-[70px] bg-white">

        {/* EN-TÊTE */}
        <header className="max-w-3xl mx-auto px-6 sm:px-8 pt-16 pb-12">
          <Link href={`/${locale}/blog`} className="inline-flex items-center gap-2 text-[13px] text-gray-500 hover:text-[#006c36] transition-colors mb-12">
            <ArrowLeft size={15} /> Retour au blog
          </Link>
          <p className="text-[#006c36] text-[11px] font-medium tracking-[0.3em] uppercase mb-5">{post.category}</p>
          <h1 className="text-gray-900 font-semibold leading-[1.1] mb-8" style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(34px,5vw,54px)" }}>
            {post.title}
          </h1>
          <p className="text-[13px] text-gray-400">
            {post.author} · {post.date} · {post.readingTime} min de lecture
          </p>
        </header>

        {/* IMAGE */}
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <div className="relative aspect-[16/8] rounded-2xl overflow-hidden bg-gray-100">
            <Image src={post.image} alt={post.title} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          </div>
        </div>

        {/* CONTENU */}
        <article className="max-w-[680px] mx-auto px-6 sm:px-8 py-20">
          {post.blocks.map((block, i) => <Block key={i} block={block} />)}

          <aside className="mt-16 pt-10 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-gray-900 text-2xl font-semibold mb-1" style={{ fontFamily: "var(--font-heading)" }}>Visiter nos villas à Bingerville</p>
              <p className="text-gray-500 text-sm">Nos conseillers vous accompagnent, de la visite à la remise des clés.</p>
            </div>
            <a
              href="https://wa.me/2250716171717"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-2 rounded-full bg-[#006c36] hover:bg-[#004824] text-white text-sm font-medium px-6 py-3 transition-colors"
            >
              <MessageCircle size={16} /> Parler à un conseiller
            </a>
          </aside>
        </article>

        {/* À LIRE ENSUITE */}
        <section className="border-t border-gray-100 bg-[#f4f8f5] py-20 px-6 sm:px-8">
          <Link href={suggestion.href} className="group max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100">
              <Image src={suggestion.image} alt={suggestion.title} fill sizes="(min-width: 768px) 480px, 100vw" className="object-cover group-hover:scale-[1.03] transition-transform duration-700" />
            </div>
            <div>
              <p className="text-[#006c36] text-[11px] font-medium tracking-[0.3em] uppercase mb-4">{suggestion.label}</p>
              <h2 className="text-gray-900 text-3xl font-semibold leading-snug mb-4 group-hover:text-[#006c36] transition-colors" style={{ fontFamily: "var(--font-heading)" }}>
                {suggestion.title}
              </h2>
              <p className="text-gray-500 text-[15px] leading-relaxed mb-6">{suggestion.text}</p>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#006c36]">
                {suggestion.cta} <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
