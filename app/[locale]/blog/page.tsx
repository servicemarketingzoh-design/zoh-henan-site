import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Header from "../components/Header";
import FloatingButtons from "../components/FloatingButtons";
import Footer from "../components/Footer";
import { blogPosts } from "@/lib/blog";

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const featured = blogPosts.find((p) => p.featured) ?? blogPosts[0];
  const others = blogPosts.filter((p) => p.slug !== featured?.slug);

  return (
    <>
      <Header />
      <FloatingButtons />
      <main className="min-h-screen pt-[70px] bg-white">

        {/* EN-TÊTE */}
        <section className="px-6 sm:px-12 pt-24 pb-16 text-center">
          <p className="text-[#006c36] text-[11px] font-medium tracking-[0.3em] uppercase mb-5">Le blog Zoh-Henan</p>
          <h1 className="text-gray-900 font-semibold leading-tight mb-6" style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(36px,5vw,60px)" }}>
            Conseils & guides immobiliers
          </h1>
          <p className="text-gray-500 text-[15px] leading-relaxed max-w-xl mx-auto">
            Choisir, financer et bien vivre votre maison en Côte d&apos;Ivoire, expliqué simplement par nos équipes.
          </p>
        </section>

        <div className="max-w-6xl mx-auto px-6 sm:px-8 pb-28">

          {/* ARTICLE À LA UNE */}
          {featured && (
            <Link href={`/${locale}/blog/${featured.slug}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <div>
                <p className="text-[#006c36] text-[11px] font-medium tracking-[0.25em] uppercase mb-4">{featured.category}</p>
                <h2 className="text-gray-900 font-semibold leading-[1.15] mb-5 group-hover:text-[#006c36] transition-colors" style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,3.2vw,40px)" }}>
                  {featured.title}
                </h2>
                <p className="text-gray-500 text-[15px] leading-relaxed mb-8">{featured.excerpt}</p>
                <div className="flex items-center justify-between gap-6">
                  <p className="text-xs text-gray-400">{featured.date} · {featured.readingTime} min de lecture</p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#006c36]">
                    Lire l&apos;article <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* AUTRES ARTICLES */}
          {others.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 mt-24 pt-16 border-t border-gray-100">
              {others.map((post) => (
                <Link key={post.slug} href={`/${locale}/blog/${post.slug}`} className="group">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-gray-100 mb-5">
                    <Image src={post.image} alt={post.title} fill sizes="(min-width: 1024px) 360px, 50vw" className="object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                  </div>
                  <p className="text-[#006c36] text-[11px] font-medium tracking-[0.25em] uppercase mb-3">{post.category}</p>
                  <h3 className="text-gray-900 text-2xl font-semibold leading-snug mb-3 group-hover:text-[#006c36] transition-colors" style={{ fontFamily: "var(--font-heading)" }}>
                    {post.title}
                  </h3>
                  <p className="text-xs text-gray-400">{post.date} · {post.readingTime} min</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
