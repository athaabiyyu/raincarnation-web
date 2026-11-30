import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import BookingSteps from "@/components/sections/BookingSteps";
import CtaBanner from "@/components/sections/CtaBanner";
import Facilities from "@/components/sections/Facilities";
import FeaturedRoutes from "@/components/sections/FeaturedRoutes";
import { slimRoutes } from "@/utils/slim-route";
import TravelHero from "@/components/sections/TravelHero";
import FaqTravel from "@/components/sections/FaqTravel";
import { siteConfig } from "@/config/site";
import { getSiteConfig } from "@/lib/wordpress/config";
import { getRoutes } from "@/lib/wordpress/routes";
import type { Route } from "@/types/route";
import { capitalizeFirst } from "@/utils/capitalize-first";
import { decodeHtml } from "@/utils/decode-html";
import { formatRupiah, lowestPrice } from "@/utils/price";
import { getRoutePairs } from "@/utils/route-pairs";

const title = "Travel Malang, Batu, Surabaya & Juanda per Kursi | Raincarnation";
const description =
  "Travel Malang, Batu, Surabaya, Pandaan, dan Juanda. Tarif per orang sudah termasuk tol dan parkir. Jemput dan antar di titik yang ditentukan.";
export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/travel",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
    url: "/travel",
    title,
    description,
    images: [
      {
        url: "/images/og-travel.jpg",
        width: 1200,
        height: 670,
        alt: "Van travel Raincarnation di jalan dengan latar pegunungan",
      },
    ],
  },
};

async function loadRoutes(): Promise<Route[]> {
  try {
    return await getRoutes();
  } catch (error) {
    console.error(
      "[TravelRegulerPage] Gagal mengambil rute dari CMS:",
      error
    );
    if (process.env.NODE_ENV === "production") throw error;
    return [];
  }
}

export default async function TravelRegulerPage() {
  const [config, routes] = await Promise.all([
    getSiteConfig(),
    loadRoutes(),
  ]);
  const whatsapp = config.contact?.whatsapp ?? "";
  const pairs = getRoutePairs(routes);
  const lowestFare = formatRupiah(
    lowestPrice(routes.map((route) => route.acf?.tarif)),
  );

  // 1. Structured Data Utama
  const travelServiceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Travel per kursi",
    name: "Travel Antar Kota per Kursi - Raincarnation",
    description,
    url: `${siteConfig.url}/travel`,
    areaServed: [
      { "@type": "AdministrativeArea", name: "Kota Malang" },
      { "@type": "AdministrativeArea", name: "Kota Batu" },
      { "@type": "AdministrativeArea", name: "Kota Surabaya" },
      { "@type": "Place", name: "Pandaan" },
      { "@type": "Place", name: "Bandara Juanda, Sidoarjo" },
    ],
    provider: {
      "@id": `${siteConfig.url}/#business`,
    },
  };

  // 2. Structured Data BreadcrumbList
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Travel",
        item: `${siteConfig.url}/travel`,
      },
    ],
  };

  // 3. Structured Data ItemList untuk daftar rute
  const routeListItems = routes
    .filter((route) => route.slug)
    .map((route, index) => {
      const routeName = capitalizeFirst(decodeHtml(route.title));
      const routeUrl = `${siteConfig.url}/travel/${route.slug}`;
      const rawPrice = Number(route.acf?.tarif);
      const hasValidPrice = Number.isFinite(rawPrice) && rawPrice > 0;

      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: routeName,
          url: routeUrl,
          provider: {
            "@id": `${siteConfig.url}/#business`,
          },
          ...(hasValidPrice
            ? {
              offers: {
                "@type": "Offer",
                price: rawPrice,
                priceCurrency: "IDR",
                availability: "https://schema.org/InStock",
              },
            }
            : {}),
        },
      };
    });

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Daftar Rute Travel",
    itemListElement: routeListItems,
  };

  return (
    <main className="w-full bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(travelServiceLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />
      {routeListItems.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(itemListLd).replace(/</g, "\\u003c"),
          }}
        />
      )}

      {/* Breadcrumb visual (selaras dengan BreadcrumbList JSON-LD) */}
      <nav
        aria-label="Breadcrumb"
        className="w-full px-gutter py-space-md"
      >
        <ol className="flex items-center gap-1.5 text-xs text-on-surface-variant sm:text-sm">
          <li className="shrink-0">
            <Link href="/" className="hover:text-primary hover:underline">
              Beranda
            </Link>
          </li>
          <li aria-hidden="true" className="shrink-0">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li aria-current="page" className="font-semibold text-on-surface">
            Travel
          </li>
        </ol>
      </nav>


      {/* Hero & Form Pencarian Menyatu */}
      <TravelHero
        whatsapp={whatsapp}
        pairs={pairs}
        lowestFare={lowestFare}
      />

      {whatsapp && routes.length > 0 && (
        <FeaturedRoutes
          routes={slimRoutes(routes)}
          whatsapp={whatsapp}
        />
      )}

      <Facilities />

      <BookingSteps />

      <FaqTravel whatsapp={whatsapp} />

      {whatsapp && <CtaBanner whatsapp={whatsapp} />}
    </main>
  );
}