"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Plus, Minus, Search, MessageCircle } from "lucide-react";
import Header from "../components/Header";
import FloatingButtons from "../components/FloatingButtons";
import Footer from "../components/Footer";
import { faq } from "@/lib/faq";

export default function FaqPage() {
  const { locale = "fr" } = useParams<{ locale?: string }>();
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const q = query.trim().toLowerCase();
  const results = faq
    .map((item, index) => ({ ...item, index }))
    .filter((item) => !q || item.question.toLowerCase().includes(q) || item.reponse.toLowerCase().includes(q));

  return (
    <>
      <Header />
      <FloatingButtons />
      <main className="min-h-screen pt-[70px] bg-white">

        {/* EN-TÊTE */}
        <section className="px-6 sm:px-12 pt-24 pb-16 text-center">
          <p className="text-[#006c36] text-[11px] font-medium tracking-[0.3em] uppercase mb-5">Centre d&apos;aide</p>
          <h1 className="text-gray-900 font-semibold leading-tight mb-6" style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(36px,5vw,60px)" }}>
            Questions fréquentes
          </h1>
          <p className="text-gray-500 text-[15px] leading-relaxed max-w-xl mx-auto mb-10">
            Tout ce qu&apos;il faut savoir sur Zoh-Henan Immobilier, la Cité Prestige, nos villas et leur financement.
          </p>
          <div className="max-w-md mx-auto flex items-center gap-3 border-b border-gray-200 focus-within:border-[#006c36] px-1 py-3 transition-colors">
            <Search size={17} className="text-gray-400 flex-shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher une question"
              aria-label="Rechercher une question"
              className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
            />
          </div>
        </section>

        {/* QUESTIONS */}
        <section className="px-6 sm:px-12 pb-28">
          <div className="max-w-3xl mx-auto border-t border-gray-100">
            {results.length === 0 && (
              <p className="text-center text-sm text-gray-500 py-16">Aucune question ne correspond à votre recherche.</p>
            )}
            {results.map((item) => {
              const open = openIndex === item.index;
              return (
                <div key={item.index} className="border-b border-gray-100">
                  <button
                    onClick={() => setOpenIndex(open ? null : item.index)}
                    aria-expanded={open}
                    className="w-full flex items-start justify-between gap-6 py-7 text-left group"
                  >
                    <span
                      className={`text-[22px] leading-snug font-semibold transition-colors ${open ? "text-[#006c36]" : "text-gray-900 group-hover:text-[#006c36]"}`}
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {item.question}
                    </span>
                    <span className={`mt-1 w-8 h-8 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${open ? "border-[#006c36] text-[#006c36]" : "border-gray-200 text-gray-400"}`}>
                      {open ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>
                  {open && (
                    <p className="zh-msg-in pb-8 pr-14 text-gray-600 text-[15px] leading-[1.9]">{item.reponse}</p>
                  )}
                </div>
              );
            })}
          </div>

          {/* CONTACT */}
          <div className="max-w-3xl mx-auto mt-20 text-center">
            <p className="text-gray-900 text-2xl font-semibold mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              Vous ne trouvez pas votre réponse ?
            </p>
            <p className="text-gray-500 text-sm mb-8">Nos conseillers vous répondent du lundi au vendredi, de 8h à 18h.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://wa.me/2250716171717"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#006c36] hover:bg-[#004824] text-white text-sm font-medium px-7 py-3.5 rounded-full transition-colors"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 border border-gray-200 hover:border-[#006c36] text-gray-700 hover:text-[#006c36] text-sm font-medium px-7 py-3.5 rounded-full transition-colors"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
