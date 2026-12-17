"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle } from "lucide-react";

export type FaqItem = {
     question: string;
     answer: string;
     link?: { label: string; href: string };
};

export type FaqStartingPrices = {
     lepasKunci?: string;
     lepasKunciBulanan?: string;
     allIn?: string;
     nonAllIn?: string;
};

type SewaMobilFaqProps = {
     startingPrices?: FaqStartingPrices;
     items?: FaqItem[];
     heading?: string;
     intro?: string;
     tone?: "base" | "low";
};

function buildPriceAnswer(prices?: FaqStartingPrices): string {
     const withDriver: string[] = [];
     if (prices?.allIn) {
          withDriver.push(`All In mulai ${prices.allIn} per hari`);
     }
     if (prices?.nonAllIn) {
          withDriver.push(`Non All In mulai ${prices.nonAllIn} per hari`);
     }

     const sentences: string[] = ["Tarif bergantung pada unit dan layanan."];

     if (withDriver.length > 0) {
          sentences.push(
               `Dengan sopir: ${withDriver.join(", ")}. Carter Drop Off dihitung per rute.`,
          );
     } else {
          sentences.push(
               "Dengan sopir: Carter Drop Off per rute, serta All In atau Non All In per hari.",
          );
     }

     if (prices?.lepasKunci) {
          sentences.push(
               `Tanpa sopir: Lepas Kunci mulai ${prices.lepasKunci} per 12 jam, juga tersedia bulanan dan tahunan.`,
          );
     } else {
          sentences.push(
               "Tanpa sopir: Lepas Kunci per 12 jam, bulanan, atau tahunan.",
          );
     }

     sentences.push(
          "Harga All In per hari dan Lepas Kunci per 12 jam tampil di kartu unit pada bagian Pilihan Armada, sesuai layanan yang tersedia untuk unit tersebut. Untuk tarif layanan lain, rute lain, atau pertanyaan tarif, tanyakan ke admin lewat WhatsApp.",
     );

     return sentences.join(" ");
}

function buildFaqs(prices?: FaqStartingPrices): FaqItem[] {
     return [
          {
               question: "Apa bedanya sewa mobil All In dan Non All In?",
               answer:
                    "Keduanya menggunakan sopir dan dihitung per hari. All In mencakup unit, BBM, sopir, makan sopir, tol, dan parkir. Non All In mencakup unit, BBM, dan sopir. Makan sopir, tol, dan parkir tidak termasuk dalam paket Non All In.",
          },
          {
               question: "Apa itu Carter Drop Off 1 Arah?",
               answer:
                    "Carter Drop Off adalah mobil dengan sopir untuk mengantar satu rombongan dari titik jemput ke tujuan dalam satu arah. Tarif dihitung per rute, lalu titik jemput dan jam berangkat dikonfirmasi bersama admin.",
          },
          {
               question: "Berapa durasi tiap paket sewa mobil?",
               answer:
                    "Lepas Kunci tersedia per 12 jam, bulanan, atau tahunan. All In dan Non All In dihitung per hari. Carter Drop Off dihitung per rute.",
          },
          {
               question: "Berapa harga sewa mobil dengan sopir dan tanpa sopir?",
               answer: buildPriceAnswer(prices),
          },
          {
               question: "Kapan layanan sewa mobil beroperasi?",
               answer:
                    "Layanan sewa mobil beroperasi pukul 05.00 sampai 22.00 setiap hari. Admin WhatsApp dapat dihubungi 24 jam untuk pertanyaan dan konfirmasi pemesanan.",
          },
          {
               question: "Di mana layanan Lepas Kunci tersedia dan apa syaratnya?",
               answer:
                    "Lepas Kunci tersedia di Malang dan Batu. Penyewa perlu menyiapkan dokumen identitas, mengikuti verifikasi, membayar sewa di muka, dan menyediakan deposit sesuai ketentuan. Persyaratan dapat berbeda untuk penyewa pribadi dan perusahaan.",
               link: {
                    label: "Baca syarat lengkap sewa mobil lepas kunci",
                    href: "/syarat-sewa-mobil-lepas-kunci",
               },
          },
          {
               question: "Bagaimana cara memesan sewa mobil?",
               answer:
                    "Pilih jenis layanan dan armada, lalu isi rute serta jadwal pada formulir. Kirim permintaan melalui WhatsApp agar admin dapat mengonfirmasi ketersediaan dan tarif akhir.",
          },
     ];
}

export default function SewaMobilFaq({
     startingPrices,
     items,
     heading = "Pertanyaan Seputar Paket Sewa Mobil",
     intro = "Ringkasan pilihan paket, durasi, tarif, syarat lepas kunci, dan cara memesan.",
     tone = "low",
}: SewaMobilFaqProps) {
     const [openIndex, setOpenIndex] = useState<number | null>(0);
     const faqs = items ?? buildFaqs(startingPrices);

     const toggleFaq = (index: number) => {
          setOpenIndex(openIndex === index ? null : index);
     };

     const faqSchema = {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
               "@type": "Question",
               name: faq.question,
               acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
               },
          })),
     };

     return (
          <section
               className={`w-full ${tone === "base" ? "bg-surface" : "bg-surface-container-low"} py-space-xl`}
          >
               {/* FAQPage schema yang mencerminkan pertanyaan yang terlihat */}
               <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                         __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
                    }}
               />

               <div className="mx-auto flex max-w-6xl flex-col items-center gap-space-xl px-gutter">
                    <div className="flex w-full max-w-3xl flex-col items-center gap-space-lg text-center">
                         {/* Header Section (Spacing disamakan persis dengan PILIHAN SEWA FLEKSIBEL) */}
                         <div className="flex w-full flex-col items-center gap-space-sm">
                              <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-primary mb-0.5">
                                   PERTANYAAN UMUM
                              </span>

                              <h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight text-on-surface">
                                   {heading}
                              </h2>

                              {intro && (
                                   <p className="max-w-2xl font-body-md text-body-md leading-relaxed text-on-surface-variant pt-1">
                                        {intro}
                                   </p>
                              )}
                         </div>

                         {/* Daftar Kartu FAQ Accordion (Gap antar card menggunakan gap-space-md) */}
                         <div className="flex w-full flex-col gap-space-md text-left pt-space-xs">
                              {faqs.map((item, index) => {
                                   const isOpen = openIndex === index;
                                   return (
                                        <div
                                             key={index}
                                             className="overflow-hidden rounded-2xl border border-surface-container-high/80 bg-surface-container-lowest shadow-xs transition-all hover:border-primary/30"
                                        >
                                             <button
                                                  type="button"
                                                  onClick={() => toggleFaq(index)}
                                                  className="flex w-full items-center justify-between gap-3.5 p-space-md text-left transition-colors hover:text-primary"
                                                  aria-expanded={isOpen}
                                             >
                                                  <div className="flex items-center gap-3">
                                                       <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                            <HelpCircle size={18} aria-hidden="true" />
                                                       </div>
                                                       <span className="font-body-md text-body-md font-bold text-on-surface">
                                                            {item.question}
                                                       </span>
                                                  </div>
                                                  <ChevronDown
                                                       className={`h-5 w-5 shrink-0 text-on-surface-variant transition-transform duration-200 ${isOpen ? "rotate-180 text-primary" : ""
                                                            }`}
                                                  />
                                             </button>
                                             <div
                                                  className={`border-t border-surface-container-high/40 px-space-md pb-space-md pt-space-xs ${isOpen ? "" : "hidden"}`}
                                             >
                                                  <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant sm:pl-9">
                                                       {item.answer}
                                                  </p>
                                                  {item.link && (
                                                       <p className="mt-space-xs sm:pl-9">
                                                            <Link
                                                                 href={item.link.href}
                                                                 className="font-body-md text-body-md font-bold text-primary underline underline-offset-4 transition-colors hover:text-primary-container"
                                                            >
                                                                 {item.link.label}
                                                            </Link>
                                                       </p>
                                                  )}
                                             </div>
                                        </div>
                                   );
                              })}
                         </div>
                    </div>
               </div>
          </section>
     );
}