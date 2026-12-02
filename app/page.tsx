import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { RingkasanProfil } from "@/components/sections/RingkasanProfil";
import { LayananUnggulan } from "@/components/sections/LayananUnggulan";
import { BeritaTerbaru } from "@/components/sections/BeritaTerbaru";
import { KontakSingkat } from "@/components/sections/KontakSingkat";
import { getSiteConfig } from "@/lib/content";

const site = getSiteConfig();

export const metadata: Metadata = {
  title: site.nama,
  description: site.tagline
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <RingkasanProfil />
      <LayananUnggulan />
      <BeritaTerbaru />
      <KontakSingkat />
    </>
  );
}
