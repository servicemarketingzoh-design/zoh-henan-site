"use client";

import { useEffect, useState } from "react";
import { Type, X } from "lucide-react";

// Sélecteur d'aperçu des polices : visible uniquement sur les liens de prévisualisation
// (jamais sur www.zoh-henan.com). Le choix est mémorisé dans le navigateur.
const options = [
  { id: "", label: "A · Cormorant + Montserrat" },
  { id: "lora", label: "B · Cormorant + Lora" },
  { id: "playfair", label: "C · Cormorant + Playfair" },
  { id: "outfit", label: "D · Cormorant + Outfit" },
  { id: "hier", label: "E · Playfair + Outfit (hier)" },
];

const read = (key: string) => {
  try { return localStorage.getItem(key) ?? ""; } catch { return ""; }
};
const write = (key: string, value: string) => {
  try { localStorage.setItem(key, value); } catch {}
};

export default function FontPreview() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [police, setPolice] = useState("");
  const [italique, setItalique] = useState(false);

  useEffect(() => {
    if (window.location.hostname.endsWith("zoh-henan.com")) return;
    const params = new URLSearchParams(window.location.search);
    const p = params.get("police") ?? read("zh-police");
    const i = (params.get("italique") ?? read("zh-italique")) === "1";
    // Lecture unique de l'état du navigateur au montage.
    const t = setTimeout(() => { setVisible(true); setPolice(p); setItalique(i); }, 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const html = document.documentElement;
    if (police) html.dataset.police = police; else delete html.dataset.police;
    if (italique) html.dataset.italique = "1"; else delete html.dataset.italique;
    write("zh-police", police);
    write("zh-italique", italique ? "1" : "");
  }, [visible, police, italique]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 left-6 z-[60] text-[13px]" style={{ fontFamily: "system-ui, sans-serif" }}>
      {open ? (
        <div className="w-64 rounded-2xl bg-white/95 backdrop-blur border border-gray-200 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.25)] p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="font-semibold text-gray-900">Essai des polices</p>
            <button onClick={() => setOpen(false)} aria-label="Fermer" className="text-gray-400 hover:text-gray-700">
              <X size={16} />
            </button>
          </div>
          <p className="text-gray-400 text-[11px] mb-2">Titres + petites écritures</p>
          <div className="space-y-1 mb-4">
            {options.map((o) => (
              <button
                key={o.id}
                onClick={() => setPolice(o.id)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                  police === o.id ? "bg-[#006c36] text-white" : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
            <input type="checkbox" checked={italique} onChange={(e) => setItalique(e.target.checked)} className="accent-[#006c36]" />
            Sur-titres en italique
          </label>
          <p className="text-gray-400 text-[11px] mt-3">Visible seulement sur l&apos;aperçu, pas sur le site officiel.</p>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-white/95 backdrop-blur border border-gray-200 shadow-md px-4 py-2.5 text-gray-700 hover:text-[#006c36]"
        >
          <Type size={15} /> Polices
        </button>
      )}
    </div>
  );
}
