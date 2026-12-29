import type { Metadata } from "next";
import TandemApp from "@/components/TandemApp";
import { LOCALES, MESSAGES } from "@/lib/i18n";
import { legalSite } from "@/lib/legal";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const t = MESSAGES.de;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: t.appName,
  description: t.subtitle,
  url: `${legalSite.url}/`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  inLanguage: LOCALES,
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  author: { "@type": "Person", name: legalSite.developer.name },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* The app renders in the browser only; this is what visitors and crawlers without JavaScript get. */}
      <noscript>
        <main className="mx-auto max-w-2xl px-4 py-10">
          <h1 className="font-display text-3xl font-semibold">{t.headline}</h1>
          <p className="mt-2">{t.subtitle}</p>
          <ol className="mt-6 list-decimal space-y-2 pl-5">
            {t.welcomeSteps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>: {step.text}
              </li>
            ))}
          </ol>
          <p className="mt-6">{t.welcomePrivacy}</p>
        </main>
      </noscript>
      <TandemApp />
    </>
  );
}
