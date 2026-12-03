"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams, usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { ShoppingBag, ChevronDown } from "lucide-react";
import { useCart } from "./CartContext";

type NavLink = {
  href: string;
  label: string;
  // Chemins pour lesquels l'onglet est considéré comme actif (par défaut : href)
  match?: string[];
  dropdown?: { href: string; label: string }[];
};

const navLinks: NavLink[] = [
  { href: "/", label: "Accueil" },
  {
    href: "/mission",
    label: "Chez Zoh",
    dropdown: [
      { href: "/mission#histoire", label: "Notre histoire" },
      { href: "/mission#mission", label: "Notre mission" },
      { href: "/mission#valeurs", label: "Nos valeurs" },
      { href: "/mission#vision", label: "Notre vision" },
      { href: "/mission#slogan", label: "Notre slogan" },
    ],
  },
  { href: "/proprietes", label: "Nos Propriétés" },
  { href: "/galerie", label: "Galerie" },
  {
    href: "/actualites",
    label: "Blog & Actualités",
    match: ["/actualites", "/blog"],
    dropdown: [
      { href: "/actualites", label: "Actualités" },
      { href: "/blog", label: "Blog" },
    ],
  },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const { locale = "fr" } = useParams<{ locale?: string }>();
  // Préfixe la langue pour éviter la redirection (qui ferait perdre l'ancre #section).
  const withLocale = (href: string) => `/${locale}${href === "/" ? "/accueil" : href}`;
  // Le chemin contient la langue (/fr/mission) : on la retire pour comparer aux liens.
  const pathname = usePathname().replace(/^\/(fr|en)(?=\/|$)/, "") || "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const { count } = useCart();

  const isActive = ({ href, match }: NavLink) =>
    href === "/" ? pathname === "/" || pathname === "/accueil" : (match ?? [href]).some((m) => pathname.startsWith(m));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenDropdown(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between pb-12 pt-10 px-10 h-[70px] bg-white/95 backdrop-blur border-b border-gray-100 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_4px_20px_-12px_rgba(0,0,0,0.15)]" : ""
      }`}
    >
      <Link href={withLocale("/")} className="flex items-center">
        <Image
          src="/images/logo.png"
          alt="Zoh-Henan Immobilier"
          width={120}
          height={74}
          className="object-contain"
          priority
        />
      </Link>

      {/* DESKTOP NAV */}
      <nav ref={navRef} className="hidden lg:flex items-center gap-1">
        {navLinks.map((link) => {
          const { href, label, dropdown } = link;
          const active = isActive(link);
          const linkClass = `relative flex items-center gap-1 text-[12px] font-medium tracking-[0.08em] uppercase px-3 py-2 transition-colors duration-200 ${
            active ? "text-[#006c36]" : "text-gray-500 hover:text-[#006c36]"
          }`;
          const underline = active && <span className="absolute bottom-0.5 left-3 right-3 h-px bg-[#006c36]" />;

          if (dropdown) {
            const open = openDropdown === href;
            return (
              <div
                key={href}
                className="relative"
                onMouseEnter={() => setOpenDropdown(href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  onClick={() => setOpenDropdown(open ? null : href)}
                  aria-expanded={open}
                  aria-haspopup="true"
                  className={`${linkClass} cursor-pointer bg-transparent border-none`}
                >
                  {label}
                  <ChevronDown size={13} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                  {underline}
                </button>

                {open && (
                  <div className="absolute top-full left-0 pt-2 w-52 z-50">
                    <div className="bg-white rounded-xl border border-gray-100 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.18)] py-2">
                      {dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={withLocale(item.href)}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-5 py-2.5 text-[13px] text-gray-600 hover:text-[#006c36] hover:bg-[#006c36]/5 transition-colors duration-150"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link key={href} href={withLocale(href)} className={linkClass}>
              {label}
              {underline}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-1">
        {/* ICÔNE PANIER */}
        <Link href={withLocale("/panier")} className="relative flex items-center justify-center w-9 h-9 rounded-full hover:bg-[#006c36]/5 transition-colors duration-200">
          <ShoppingBag size={20} strokeWidth={1.6} className="text-[#006c36]" />
          {count > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#006c36] text-white text-[9px] font-semibold rounded-full flex items-center justify-center">
              {count}
            </span>
          )}
        </Link>

        {/* BURGER MOBILE */}
        <button className="lg:hidden flex flex-col gap-[5px] p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span className={`block w-6 h-[1.5px] bg-[#006c36] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
          <span className={`block w-6 h-[1.5px] bg-[#006c36] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-[1.5px] bg-[#006c36] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="absolute top-[70px] left-0 right-0 max-h-[calc(100vh-70px)] overflow-y-auto bg-white shadow-lg border-t border-gray-100 lg:hidden">
          {navLinks.map((link) => (
            <div key={link.href}>
              <Link
                href={withLocale(link.href)}
                onClick={() => setMenuOpen(false)}
                className={`block px-8 py-4 text-[13px] font-medium tracking-[0.08em] uppercase border-b border-gray-50 ${
                  isActive(link) ? "text-[#006c36]" : "text-gray-600"
                }`}
              >
                {link.label}
              </Link>
              {link.dropdown?.map((item) => (
                <Link
                  key={item.href}
                  href={withLocale(item.href)}
                  onClick={() => setMenuOpen(false)}
                  className="block px-12 py-3 text-sm text-gray-500 border-b border-gray-50"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
