import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { KASHMIR_ADS } from "@/lib/meta/kashmir-special-data";
import "@/components/meta/kashmir-special/kashmir-special.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: KASHMIR_ADS.defaultH1,
  },
  description: KASHMIR_ADS.description,
  alternates: {
    canonical: KASHMIR_ADS.path,
  },
  openGraph: {
    title: KASHMIR_ADS.defaultH1,
    description: KASHMIR_ADS.description,
    url: KASHMIR_ADS.path,
    images: [`${KASHMIR_ADS.img}/hero.webp`],
  },
};

export default function KashmirSpecialLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${plusJakarta.variable} ${plusJakarta.className}`}>
      {children}
    </div>
  );
}
