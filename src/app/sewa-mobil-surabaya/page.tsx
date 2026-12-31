import type { Metadata } from "next";
import Link from "next/link";
import {
     CalendarDays,
     ChevronRight,
     MapPin,
     MessageCircle,
     Wallet,
} from "lucide-react";
import SewaMobilCityHero, {
     type FeatureItem,
} from "@/components/sections/SewaMobilCityHero";
import SewaMobilCityInfo, {
     type CityInfoBlock,
} from "@/components/sections/SewaMobilCityInfo";
import SewaMobilFleet from "@/components/sections/SewaMobilFleet";
import SewaMobilFaq, { type FaqItem } from "@/components/sections/SewaMobilFaq";
import { siteConfig } from "@/config/site";
import { getSiteConfig } from "@/lib/wordpress/config";
import { getArmadaList } from "@/lib/wordpress/armada";
import { lowestPrice, formatRupiah } from "@/utils/price";
import type { Armada } from "@/types/armada";

const title = "Sewa Mobil Surabaya dengan Sopir, Harian | Raincarnation";
const description =
     "Sewa mobil Surabaya dengan sopir, All In atau Non All In, harian. Diantar ke alamat atau diambil di Garasi Rungkut. Admin 24 jam via WhatsApp.";

const surabayaHeroFeatures: FeatureItem[] = [
     {
          icon: <Wallet className="size-5 text-primary" />,
          tag: "Paket",
          title: "All In atau Non All In",
     },
     {
          icon: <CalendarDays className="size-5 text-primary" />,
          tag: "Durasi",
          title: "Tarif dihitung per hari",
     },
     {
          icon: <MapPin className="size-5 text-primary" />,
          tag: "Penjemputan",
          title: "Antar alamat atau Garasi Rungkut",
     },
     {
          icon: <MessageCircle className="size-5 text-primary" />,
          tag: "Pemesanan",
          title: "Konfirmasi unit dan tarif via WhatsApp",
     },
];

export const metadata: Metadata = {
     title,
     description,
     alternates: { canonical: "/sewa-mobil-surabaya" },
     openGraph: {
          type: "website",
          locale: "id_ID",
          siteName: siteConfig.name,
          url: "/sewa-mobil-surabaya",
          title,
          description,
          images: [
               {
                    url: "/images/interior-armada.webp",
                    alt: "Interior armada Raincarnation",
               },
          ],
     },
};

async function loadArmada(): Promise<Armada[]> {
     try {
          return await getArmadaList();
     } catch (error) {
          console.error("Gagal memuat armada:", error);
          return [];
     }
}

function price(values: Array<string | undefined>): string {
     const lowest = lowestPrice(values);
     if (lowest === null || lowest <= 0) return "";
     return formatRupiah(lowest) ?? "";
}

function buildFaqs(armada: Armada[]): FaqItem[] {
     const allIn = price(armada.map((item) => item.acf?.harga_all_in));
     const nonAllIn = price(armada.map((item) => item.acf?.harga_non_all_in));

     const startingPrices: string[] = [];
     if (allIn) startingPrices.push(`All In mulai ${allIn} per hari`);
     if (nonAllIn) startingPrices.push(`Non All In mulai ${nonAllIn} per hari`);
     const priceAnswer = startingPrices.length
          ? `${startingPrices.join(". ")}. Tarif akhir bergantung pada unit dan rute. Konfirmasi ketersediaan serta biaya antar ke admin lewat WhatsApp.`
          : "Tarif dihitung per hari dan bergantung pada unit serta rute. Konfirmasi harga dan ketersediaan ke admin lewat WhatsApp.";

     return [
          {
               question: "Rental mobil Surabaya 1 hari berapa?",
               answer: `Kedua paket menggunakan sopir. ${priceAnswer}`,
          },
          {
               question: "Apa perbedaan paket All In dan Non All In?",
               answer:
                    "All In mencakup unit, BBM, sopir, makan sopir, tol, dan parkir. Non All In mencakup unit, BBM, dan sopir; makan sopir, tol, serta parkir dibayar terpisah.",
          },
          {
               question: "Apakah mobil bisa diantar ke alamat di Surabaya?",
               answer:
                    "Unit dapat diantar ke alamat dalam area layanan atau diambil di Garasi Rungkut. Sampaikan alamat jemput kepada admin untuk memastikan cakupan layanan dan biaya antar.",
          },
          {
               question: "Apakah tersedia sewa mobil lepas kunci di Surabaya?",
               answer:
                    "Tidak. Layanan Lepas Kunci tersedia di Malang dan Batu, bukan di Surabaya.",
               link: {
                    label: "Lihat layanan sewa mobil Malang & Batu",
                    href: "/sewa-mobil-malang",
               },
          },
          {
               question: "Informasi apa yang perlu disiapkan untuk memesan?",
               answer:
                    "Kirim pilihan unit, paket, tanggal dan waktu, jumlah penumpang, serta titik jemput dan tujuan. Admin akan mengonfirmasi ketersediaan, tarif akhir, dan biaya antar melalui WhatsApp.",
          },
     ];
}

function buildServiceBlocks(armada: Armada[]): CityInfoBlock[] {
     const allIn = price(armada.map((item) => item.acf?.harga_all_in));
     const nonAllIn = price(armada.map((item) => item.acf?.harga_non_all_in));
     const startingPrices: string[] = [];

     if (allIn) startingPrices.push(`All In ${allIn}`);
     if (nonAllIn) startingPrices.push(`Non All In ${nonAllIn}`);

     const priceIntro =
          startingPrices.length > 0
               ? `Tarif sewa mobil Surabaya dengan sopir dihitung per hari. Harga mulai ${startingPrices.join(" dan ")} per hari, bergantung pada unit. Konfirmasi tarif akhir, ketersediaan, dan biaya antar sebelum memesan.`
               : "Tarif sewa mobil Surabaya dengan sopir dihitung per hari dan bergantung pada unit. Konfirmasi tarif akhir, ketersediaan, dan biaya antar sebelum memesan.";

     return [
          {
               heading: "Harga dan Paket Sewa Mobil Surabaya",
               subheading: priceIntro,
               items: [
                    {
                         title: "All In",
                         text: "Tarif per hari sudah mencakup unit, BBM, sopir, makan sopir, tol, dan parkir.",
                    },
                    {
                         title: "Non All In",
                         text: "Tarif per hari mencakup unit, BBM, dan sopir. Makan sopir, tol, dan parkir dibayar terpisah.",
                    },
               ],
          },
     ];
}

const detailBlocks: CityInfoBlock[] = [
     {
          heading: "Perjalanan dengan Mobil Privat ke Luar Kota",
          paragraphs: [
               "Untuk perjalanan privat dari Surabaya ke Malang atau tujuan lain, sampaikan titik jemput, tujuan, tanggal, dan durasi kepada admin. Admin akan mengonfirmasi rute yang dilayani, ketersediaan unit, serta tarif sebelum pemesanan.",
          ],
          link: {
               before: "Jika hanya membutuhkan kursi per orang, lihat",
               label: "Travel Surabaya Malang",
               href: "/travel/surabaya-malang",
          },
     },
     {
          heading: "Diantar ke Alamat atau Dijemput di Garasi Rungkut",
          paragraphs: [
               "Unit dapat diantar ke alamat dalam area layanan Surabaya atau diambil di Garasi Surabaya, Jl. Baruk Barat VIII No.A-103, Kedung Baruk, Rungkut. Sampaikan alamat jemput kepada admin untuk memastikan cakupan layanan dan biaya antar.",
          ],
          link: {
               before: "Lepas Kunci tersedia di",
               label: "Malang & Batu",
               href: "/sewa-mobil-malang",
          },
     },
];

export default async function SewaMobilSurabayaPage() {
     const [config, armada] = await Promise.all([
          getSiteConfig(),
          loadArmada(),
     ]);
     const whatsapp = config.contact?.whatsapp ?? "";

     const serviceLd = {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Sewa Mobil Surabaya dengan Sopir - Raincarnation",
          serviceType: "Sewa mobil dengan sopir",
          description,
          url: `${siteConfig.url}/sewa-mobil-surabaya`,
          areaServed: [{ "@type": "AdministrativeArea", name: "Kota Surabaya" }],
          hasOfferCatalog: {
               "@type": "OfferCatalog",
               name: "Layanan Sewa Mobil Surabaya",
               itemListElement: [
                    {
                         "@type": "Offer",
                         itemOffered: { "@type": "Service", name: "Sewa Mobil All In" },
                    },
                    {
                         "@type": "Offer",
                         itemOffered: {
                              "@type": "Service",
                              name: "Sewa Mobil Non All In",
                         },
                    },
               ],
          },
          provider: {
               "@id": `${siteConfig.url}/#business`,
          },
     };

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
                    name: "Sewa Mobil",
                    item: `${siteConfig.url}/sewa-mobil`,
               },
               {
                    "@type": "ListItem",
                    position: 3,
                    name: "Sewa Mobil Surabaya",
                    item: `${siteConfig.url}/sewa-mobil-surabaya`,
               },
          ],
     };

     return (
          <main className="w-full bg-surface">
               <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                         __html: JSON.stringify(serviceLd).replace(/</g, "\\u003c"),
                    }}
               />
               <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                         __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
                    }}
               />

               <nav
                    aria-label="Breadcrumb"
                    className="mx-auto max-w-6xl px-gutter pt-space-md"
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
                         <li className="shrink-0">
                              <Link
                                   href="/sewa-mobil"
                                   className="hover:text-primary hover:underline"
                              >
                                   Sewa Mobil
                              </Link>
                         </li>
                         <li aria-hidden="true" className="shrink-0">
                              <ChevronRight className="h-3.5 w-3.5" />
                         </li>
                         <li
                              aria-current="page"
                              className="min-w-0 truncate font-semibold text-on-surface"
                         >
                              Sewa Mobil Surabaya
                         </li>
                    </ol>
               </nav>

               <SewaMobilCityHero
                    badge="SEWA & RENTAL MOBIL SURABAYA"
                    titleStart="Sewa Mobil Surabaya"
                    titleHighlight="dengan Sopir"
                    intro="Butuh sewa mobil Surabaya dengan sopir untuk perjalanan harian? Pilih paket All In atau Non All In. Unit dapat diantar ke alamat dalam area layanan atau diambil di Garasi Rungkut. Tarif dan ketersediaan dikonfirmasi melalui WhatsApp."
                    whatsapp={whatsapp}
                    whatsappMessage="Halo Admin Raincarnation, saya ingin tanya sewa mobil di Surabaya."
                    fleetAnchorId="#pilihan-armada"
                    features={surabayaHeroFeatures}
               />

               <SewaMobilCityInfo blocks={buildServiceBlocks(armada)} tone="low" />
               <SewaMobilFleet
                    armada={armada}
                    whatsapp={whatsapp}
                    showLepasKunciPrice={false}
                    showNonAllInPrice={true}
                    title="Pilihan Unit Sewa Mobil Surabaya"
                    description="Pilih unit sesuai jumlah penumpang dan bagasi, dengan sopir. Tanyakan ketersediaan dan tarifnya lewat WhatsApp."
               />
               <SewaMobilCityInfo
                    blocks={detailBlocks}
                    tone="low"
                    sectionHeading="Rute dan Penjemputan di Surabaya"
                    sectionIntro="Layanan mobil privat dengan sopir untuk perjalanan harian. Bagikan titik jemput dan tujuan agar admin dapat mengonfirmasi rute, ketersediaan unit, serta biaya antar."
               />

               <SewaMobilFaq
                    items={buildFaqs(armada)}
                    heading="Pertanyaan Seputar Sewa Mobil Surabaya"
                    intro="Jawaban tentang tarif harian, isi paket, pengantaran, dan cara memesan."
               />
          </main>
     );
}