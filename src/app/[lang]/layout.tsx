import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Figtree, Hind_Siliguri } from "next/font/google";
import "../globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { getDict, hasLocale, href, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
const bangla = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b2a5b",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDict(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s · Fertiva IVF` },
    description: t.meta.description,
    applicationName: "Fertiva IVF",
    alternates: { canonical: `/${lang}`, languages: { en: "/en", bn: "/bn" } },
    openGraph: {
      type: "website",
      siteName: "Fertiva IVF",
      title: t.meta.title,
      description: t.meta.description,
      locale: lang === "bn" ? "bn_BD" : "en_US",
      images: [{ url: "/images/facility/reception.webp", width: 1200, height: 800, alt: "Fertiva IVF reception" }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: site.legalName,
    url: `${site.url}/${lang}`,
    logo: `${site.url}/brand/logo.png`,
    image: `${site.url}/images/facility/reception.webp`,
    description: t.meta.description,
    telephone: site.phone,
    email: site.email,
    medicalSpecialty: ["Reproductive medicine", "Obstetrics and gynecology"],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    availableService: t.treatments.map((tr) => ({ "@type": "MedicalProcedure", name: tr.title })),
  };

  return (
    <html lang={lang} className={`${figtree.variable} ${bangla.variable}`}>
      <body className="min-h-dvh pb-20 sm:pb-0">
        <a href="#main" className="sr-only z-[100] rounded-full bg-navy-800 px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          {t.nav.skip}
        </a>
        <TopBar locale={lang} t={t} />
        <Header
          locale={lang}
          nav={t.nav}
          treatments={t.treatments.map(({ slug, title, short, icon }) => ({ slug, title, short, icon }))}
        />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer locale={lang} t={t} />
        <FloatingActions bookHref={href(lang, "/book")} bookLabel={t.nav.book} waLabel={t.common.whatsapp} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
