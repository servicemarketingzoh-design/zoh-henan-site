"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";

const slides = [
  {
    url: "/images/accueil/hero-slider/GUERITE ENTREE PRINCIPALE.jpg",
    alt: "Guérite entrée principale - Cité Prestige",
  },
  {
    url: "/images/accueil/hero-slider/Perspective masse 01.jpg",
    alt: "Cité Prestige Bingerville - Vue d'ensemble",
  },
  {
    url: "/images/accueil/hero-slider/VILLAS Prestige 6P vue perspective.jpg",
    alt: "Villas Prestige 6P - Vue perspective",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((index: number) => {
    if (animating) return;
    setAnimating(true);
    setCurrent((index + slides.length) % slides.length);
    setTimeout(() => setAnimating(false), 1200);
  }, [animating]);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [current, goTo]);

  return (
    <section className="relative min-h-[600px] overflow-hidden" style={{ height: "92vh" }}>
      {/* SLIDES */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-all duration-[1200ms] ease-in-out ${
            i === current ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <Image
            src={slide.url}
            alt={slide.alt}
            fill
            className="object-cover"
            priority={i === 0}
            quality={75}
            sizes="100vw"
          />
        </div>
      ))}

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/60 to-black/50 z-10" />

      {/* CONTENT */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pt-[70px]">
        <h1
          className="text-white font-semibold leading-[1.1] max-w-3xl mb-6"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(30px, 4.2vw, 58px)",
            textShadow: "0 2px 24px rgba(0,0,0,0.55)",
          }}
        >
          <span
            className="block font-semibold uppercase tracking-[0.28em] text-white mb-6"
            style={{ fontFamily: "var(--font-body)", fontSize: "clamp(10px, 0.9vw, 12px)" }}
          >
            Promoteur Immobilier à Abidjan · Villas à <span className="normal-case italic tracking-[0.05em] text-[1.35em]" style={{ fontFamily: "var(--font-heading)" }}>Bingerville</span>
          </span>
          Construire aujourd&apos;hui,<br />
          pour loger la Côte d&apos;Ivoire de demain
        </h1>

        <p
          className="text-white max-w-2xl leading-relaxed mb-10 font-normal"
          style={{
            fontSize: "clamp(14px, 1.5vw, 18px)",
            textShadow: "0 2px 10px rgba(0,0,0,0.5)",
          }}
        >
          Zoh-Henan SA développe des projets immobiliers modernes et accessibles,
          conçus pour répondre aux besoins des familles et contribuer à
          l&apos;aménagement durable du territoire Ivoirien.
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <button className="px-8 py-3.5 cursor-pointer bg-[#006c36] hover:bg-[#004824] text-white rounded-full text-sm font-medium tracking-wide transition-colors">
            Découvrir nos projets
          </button>
          <button className="cursor-pointer bg-transparent hover:bg-white/10 text-white border border-white/70 hover:border-white px-8 py-3.5 rounded-full text-sm font-medium tracking-wide transition-colors">
            Nous contacter
          </button>
        </div>
      </div>

      {/* DOTS */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
