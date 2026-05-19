import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { EMERGENCY_PHONE_DISPLAY, EMERGENCY_PHONE_E164, SITE_NAME, absoluteUrl } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Furnace Repair Markham ON | HVAC in Canada",
  description:
    "Furnace repair in Markham, ON gas, electric, and emergency furnace service. Licensed technicians, same-day response.",
  alternates: { canonical: "/ontario/markham/furnace-repair" },
  openGraph: {
    title: "Furnace Repair Markham ON | HVAC in Canada",
    description:
      "Furnace repair in Markham, ON gas, electric, and emergency furnace service. Licensed technicians, same-day response.",
    url: absoluteUrl("/ontario/markham/furnace-repair"),
    type: "article",
    siteName: SITE_NAME,
    locale: "en_CA",
  },
};

const SERVICES = [
  "Gas furnace repair",
  "Electric furnace repair",
  "Emergency furnace service",
  "Furnace tune-up",
  "Heat exchanger inspection",
] as const;

const FAQS = [
  {
    q: "How do I know my furnace needs repair?",
    a: "Common signs include uneven heating, unusual noises, short cycling, weak airflow, rising utility costs, or a furnace that fails to start. If you notice these symptoms, prompt diagnostics can prevent larger failures and improve safety.",
  },
  {
    q: "Do you offer same-day furnace repair in Markham?",
    a: "Yes. We provide same-day furnace repair in Markham whenever scheduling and parts availability allow, with urgent no-heat calls prioritized for the fastest possible response.",
  },
] as const;

export default function MarkhamFurnaceRepairPage() {
  const phoneHref = `tel:${EMERGENCY_PHONE_DISPLAY.replace(/[^0-9]/g, "")}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Ontario", item: absoluteUrl("/ontario") },
      { "@type": "ListItem", position: 3, name: "Markham", item: absoluteUrl("/ontario/markham") },
      {
        "@type": "ListItem",
        position: 4,
        name: "Furnace Repair in Markham, ON",
        item: absoluteUrl("/ontario/markham/furnace-repair"),
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Furnace Repair in Markham, ON",
    serviceType: "Furnace Repair",
    description:
      "Furnace repair in Markham, ON gas, electric, and emergency furnace service. Licensed technicians, same-day response.",
    areaServed: {
      "@type": "City",
      name: "Markham",
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "Ontario",
      },
    },
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      telephone: EMERGENCY_PHONE_E164,
      url: absoluteUrl("/"),
    },
    url: absoluteUrl("/ontario/markham/furnace-repair"),
  };

  return (
    <main className="frost-shell">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />

      <section className="frost-hero frost-section py-14">
        <div className="frost-container relative z-10">
          <div className="text-xs uppercase tracking-[0.16em] text-[#dbe7ff]">
            <Link href="/">Home</Link> / <Link href="/ontario/services/furnace-repair">Furnace Repair</Link> / <span>Markham</span>
          </div>
          <h1 className="mt-4">
            Furnace Repair in Markham, ON
            <span>Local Heating Support You Can Count On</span>
          </h1>
          <p className="mt-4">
            Furnace repair in Markham, ON is essential when heating drops, airflow weakens, or your system starts making unusual sounds. Our licensed technicians diagnose gas and electric furnace issues, explain repair options clearly, and restore safe heat fast. From emergency breakdowns to preventive tune-ups, we provide reliable, same-day service built for local winter demands across homes and small businesses in Markham.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href={phoneHref} className="frost-btn frost-btn-primary">Call {EMERGENCY_PHONE_DISPLAY}</a>
            <Link href="/ontario/services/furnace-repair" className="frost-btn frost-btn-ghost">Furnace Repair Ontario</Link>
          </div>
        </div>
      </section>

      <section className="frost-section">
        <div className="frost-container space-y-6">
          <div className="frost-card">
            <h2 className="frost-title text-2xl">Furnace Services in Markham</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <p key={service} className="rounded-xl border border-[#d4e2f4] bg-[#f9fbff] px-3 py-2 text-sm text-slate-700">
                  {service}
                </p>
              ))}
            </div>
          </div>

          <div className="frost-card">
            <h2 className="frost-title text-2xl">Furnace Repair Markham FAQs</h2>
            <div className="mt-4 space-y-3">
              {FAQS.map((faq) => (
                <details key={faq.q} className="rounded-xl border border-[#d4e2f4] bg-[#f9fbff] px-3 py-2">
                  <summary className="cursor-pointer font-semibold text-[#1f3f73]">{faq.q}</summary>
                  <p className="mt-2 text-sm text-slate-700">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
