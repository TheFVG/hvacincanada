import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { EMERGENCY_PHONE_DISPLAY, EMERGENCY_PHONE_E164, SITE_NAME, absoluteUrl } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Heat Pump Repair Markham ON | HVAC in Canada",
  description:
    "Heat pump repair in Markham, ON. Refrigerant issues, compressor faults, defrost problems licensed HVAC technicians.",
  alternates: { canonical: "/ontario/markham/heat-pump-repair" },
  openGraph: {
    title: "Heat Pump Repair Markham ON | HVAC in Canada",
    description:
      "Heat pump repair in Markham, ON. Refrigerant issues, compressor faults, defrost problems licensed HVAC technicians.",
    url: absoluteUrl("/ontario/markham/heat-pump-repair"),
    type: "article",
    siteName: SITE_NAME,
    locale: "en_CA",
  },
};

const SERVICES = [
  "Heat pump diagnostics",
  "Refrigerant recharge",
  "Compressor repair",
  "Defrost cycle fix",
  "Thermostat recalibration",
] as const;

const FAQS = [
  {
    q: "Why is my heat pump blowing cold air?",
    a: "A heat pump can blow cold air due to low refrigerant, defrost-cycle issues, thermostat settings, airflow restrictions, or compressor problems. A full diagnostic confirms whether it is normal operation, such as defrost mode, or a fault that needs repair.",
  },
  {
    q: "Do you repair all heat pump brands in Markham?",
    a: "Yes. We service most major residential and light commercial heat pump brands in Markham, including newer inverter systems and older units, with brand-specific diagnostics and practical repair recommendations.",
  },
] as const;

export default function MarkhamHeatPumpRepairPage() {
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
        name: "Heat Pump Repair in Markham, ON",
        item: absoluteUrl("/ontario/markham/heat-pump-repair"),
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Heat Pump Repair in Markham, ON",
    serviceType: "Heat Pump Repair",
    description:
      "Heat pump repair in Markham, ON. Refrigerant issues, compressor faults, defrost problems licensed HVAC technicians.",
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
    url: absoluteUrl("/ontario/markham/heat-pump-repair"),
  };

  return (
    <main className="frost-shell">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />

      <section className="frost-hero frost-section py-14">
        <div className="frost-container relative z-10">
          <div className="text-xs uppercase tracking-[0.16em] text-[#dbe7ff]">
            <Link href="/">Home</Link> / <Link href="/ontario/services/heat-pump-repair">Heat Pump Repair</Link> / <span>Markham</span>
          </div>
          <h1 className="mt-4">
            Heat Pump Repair in Markham, ON
            <span>Efficient Year-Round Comfort Support</span>
          </h1>
          <p className="mt-4">
            Heat pump repair in Markham, ON helps restore comfort when systems cycle incorrectly, lose efficiency, or blow cold air unexpectedly. Our licensed HVAC technicians diagnose refrigerant issues, compressor faults, and defrost failures with clear recommendations. We service ducted and ductless heat pump setups, complete repairs, and verify heating and cooling performance for dependable operation in all seasons across Markham homes.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href={phoneHref} className="frost-btn frost-btn-primary">Call {EMERGENCY_PHONE_DISPLAY}</a>
            <Link href="/ontario/services/heat-pump-repair" className="frost-btn frost-btn-ghost">Heat Pump Repair Ontario</Link>
          </div>
        </div>
      </section>

      <section className="frost-section">
        <div className="frost-container space-y-6">
          <div className="frost-card">
            <h2 className="frost-title text-2xl">Heat Pump Services in Markham</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <p key={service} className="rounded-xl border border-[#d4e2f4] bg-[#f9fbff] px-3 py-2 text-sm text-slate-700">
                  {service}
                </p>
              ))}
            </div>
          </div>

          <div className="frost-card">
            <h2 className="frost-title text-2xl">Heat Pump Repair Markham FAQs</h2>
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
