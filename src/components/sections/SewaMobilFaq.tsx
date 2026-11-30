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
               question: "Apa saja yang sudah termasuk dalam tarif sewa mobil?",
               answer:
                    "Rincian berbeda tiap layanan. Sewa Mobil All In sudah termasuk unit, BBM, driver, makan driver, tol, dan parkir. Sewa Mobil Non All In sudah termasuk unit, BBM, dan driver. Carter Drop Off 1 Arah sudah termasuk unit, BBM, dan driver. Lepas Kunci sudah termasuk unit dan biaya cuci, belum termasuk ongkos pengantaran.",
          },
          {
               question: "Apa bedanya sewa mobil All In dan Non All In?",
               answer:
                    "Keduanya sewa mobil dengan sopir per hari dan sudah termasuk unit, BBM, dan driver. Bedanya, All In juga sudah termasuk makan driver, tol, dan parkir, sedangkan Non All In hanya unit, BBM, dan driver. Pilih sesuai kebutuhan perjalanan Anda, atau tanyakan ke admin lewat WhatsApp.",
          },
          {
               question: "Apa maksud lepas kunci sewa mobil?",
               answer:
                    "Lepas Kunci adalah sewa mobil tanpa sopir, dikemudikan sendiri. Penyewa membawa KTP dan SIM A yang masih berlaku. Durasi sewa 12 jam, bulanan, atau tahunan. Harga sudah termasuk unit dan biaya cuci, belum termasuk ongkos pengantaran. Layanan ini tersedia di Malang dan Batu; rute luar kota tarifnya ditanyakan ke admin.",
          },
          {
               question: "Apa syarat sewa mobil lepas kunci?",
               answer:
                    "Penyewa pribadi menyerahkan KTP, SIM A yang masih berlaku, Kartu Keluarga, dan bukti alamat domisili, lalu mengikuti verifikasi identitas. Uang sewa dibayar di muka dan ada deposit sebagai jaminan, besarnya mengikuti unit dan durasi sewa. Penyewa perusahaan memiliki ketentuan dokumen tersendiri. Layanan lepas kunci tersedia di Malang dan Batu.",
               link: {
                    label: "Baca syarat lengkap sewa mobil lepas kunci",
                    href: "/syarat-sewa-mobil-lepas-kunci",
               },
          },
          {
               question: "Apa bedanya sewa mobil dengan sopir dan lepas kunci?",
               answer:
                    "Dengan sopir, mobil dikemudikan driver kami: pilihannya Carter Drop Off, All In, dan Non All In. Lepas kunci tanpa sopir, penyewa mengemudi sendiri dengan KTP dan SIM A yang masih berlaku, dan layanannya hanya untuk Malang dan Batu. Tarif dengan sopir sudah termasuk driver, sedangkan lepas kunci tidak.",
          },
          {
               question: "Apa bedanya carter dan rental mobil?",
               answer:
                    "Carter biasanya berarti mobil dipakai khusus untuk satu rombongan, dengan rute atau tujuan yang disepakati, sedangkan rental umumnya sewa unit per durasi. Di Raincarnation, Carter Drop Off 1 Arah dihitung per rute, sementara All In, Non All In, dan Lepas Kunci dihitung per durasi sewa. Tanyakan ke admin untuk pilihan yang paling cocok.",
          },
          {
               question: "Bagaimana sistem Carter Drop Off 1 Arah?",
               answer:
                    "Carter Drop Off 1 Arah adalah sewa mobil dengan sopir untuk antar satu arah dari titik jemput ke tujuan di Malang, Batu, atau Surabaya, dengan harga per rute. Titik jemput dan jam berangkat diatur bersama admin.",
          },
          {
               question: "Berapa lama durasi sewa mobil: 12 jam atau sehari?",
               answer:
                    "Lepas Kunci tersedia per 12 jam, bulanan, atau tahunan. Sewa Mobil All In dan Non All In per hari (1 hari). Carter Drop Off dihitung per rute, tanpa durasi. Butuh durasi lain? Konsultasikan dengan admin lewat WhatsApp.",
          },
          {
               question: "Berapa harga sewa mobil dengan sopir dan tanpa sopir?",
               answer: buildPriceAnswer(prices),
          },
          {
               question: "Area mana saja yang dilayani untuk sewa mobil?",
               answer:
                    "Carter Drop Off, All In, dan Non All In melayani rute standar Malang, Batu, dan Surabaya. Khusus All In dan Non All In, tujuan di kota lain, misalnya Pasuruan atau Probolinggo, bisa lewat custom rute, dan tarifnya ditanyakan ke admin. Lepas Kunci melayani rute dalam kota (Malang, Batu), sedangkan rute luar kota tarifnya ditanyakan ke admin.",
          },
     ];
}

export default function SewaMobilFaq({
     startingPrices,
     items,
     heading = "Pertanyaan Seputar Sewa Mobil Lepas Kunci & Dengan Sopir",
     intro = "Punya pertanyaan seputar sewa mobil, paket lepas kunci, atau carter drop? Cek jawaban lengkapnya di bawah ini.",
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
          <section className="w-full bg-surface py-space-xl">
               {/* Schema FAQPage untuk Google Rich Results */}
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