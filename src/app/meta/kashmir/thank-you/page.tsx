import Link from "next/link";
import { KASHMIR_ADS } from "@/lib/meta/kashmir-special-data";
import "@/components/meta/kashmir-special/kashmir-special.css";

export const metadata = {
  title: { absolute: "Thank you | Uno Trips Kashmir" },
  robots: { index: false, follow: false },
};

export default function KashmirThankYouPage() {
  const ads = KASHMIR_ADS;
  const wa = `https://wa.me/${ads.whatsapp}`;

  return (
    <div className="hs1-ty-root">
      <div className="hs1-ty-card">
        <p className="hs1-ty-brand">Uno Trips</p>
        <h1>Thank you — we got your enquiry</h1>
        <p>
          Our Kashmir expert will call you shortly. For faster help, call or WhatsApp now.
        </p>
        <div className="hs1-ty-cta">
          <a className="hs1-btn hs1-btn-primary" href={`tel:${ads.phoneTel}`}>
            Call {ads.phoneDisplay}
          </a>
          <a
            className="hs1-btn hs1-btn-wa"
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
        <p>
          <Link href={ads.path} style={{ color: "#ea580c", fontWeight: 600 }}>
            ← Back to packages
          </Link>
        </p>
      </div>
    </div>
  );
}
