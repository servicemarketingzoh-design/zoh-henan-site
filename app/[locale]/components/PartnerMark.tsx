import Image from "next/image";
import { Landmark } from "lucide-react";
import type { Partner } from "@/lib/partners";

// Logo du partenaire, ou son sigle tant que le logo n'est pas fourni.
export default function PartnerMark({ partner, size = "lg" }: { partner: Partner; size?: "sm" | "lg" }) {
  const box = size === "lg" ? "w-20 h-20 rounded-2xl" : "w-full h-16 rounded-xl";
  if (partner.logo) {
    const logoBox = size === "lg" ? "w-full h-28 rounded-2xl" : "w-full h-20 rounded-xl";
    return (
      <div className={`${logoBox} relative bg-white border border-gray-100 overflow-hidden`}>
        <Image src={partner.logo} alt={partner.nom} fill sizes="320px" className="object-contain p-3" />
      </div>
    );
  }
  return (
    <div className={`${box} flex items-center justify-center bg-[#006c36]/10 border border-[#006c36]/15`}>
      {partner.categorie === "Institution" ? (
        <Landmark size={size === "lg" ? 30 : 24} strokeWidth={1.5} className="text-[#006c36]" />
      ) : (
        <span className={`font-semibold tracking-wider text-[#006c36] ${size === "lg" ? "text-lg" : "text-base"}`}>{partner.sigle}</span>
      )}
    </div>
  );
}
