"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import FaqContactBox from "@/components/ui/FaqContactBox";

type FaqPoint = {
     label?: string;
     text: string;
};

type FaqItem = {
     question: string;
     answer: string;
     points?: FaqPoint[];
     closing?: string;
};

const faqs: FaqItem[] = [
     {
          question: "Apa itu travel per kursi (travel reguler) dan apa bedanya dengan sewa mobil?",
          answer:
               "Travel per kursi atau biasa disebut travel reguler adalah layanan perjalanan antar kota yang dipesan per kursi dengan jadwal keberangkatan tetap, sehingga Anda berbagi mobil dengan penumpang lain dan membayar sesuai jumlah kursi. Kalau Anda butuh satu mobil penuh untuk rombongan, pilih layanan Sewa Mobil.",
     },
     {
          question: "Di mana titik jemput dan antar travel, dan apakah bisa sampai rumah?",
          answer:
               "Tidak. Layanan travel kami menggunakan sistem penjemputan dan pengantaran di titik kumpul (meeting point) strategis yang telah ditentukan, bukan langsung ke alamat rumah. Berikut daftar area titik jemput berdasarkan kota:",
          points: [
               {
                    label: "Malang",
                    text: "Bundaran SMPN 5 dan area Soekarno-Hatta (Suhat).",
               },
               {
                    label: "Batu",
                    text: "Area Alun-Alun Kota Batu.",
               },
               {
                    label: "Pandaan",
                    text: "Area Bypass atau Perempatan Pandaan.",
               },
               {
                    label: "Surabaya",
                    text: "Area Pakuwon (Surabaya Barat), Tunjungan (Surabaya Tengah), dan Rungkut (Surabaya Timur).",
               },
               {
                    label: "Bandara",
                    text: "Bandara Internasional Juanda.",
               },
          ],
          closing:
               "Titik kumpul paling dekat dan akurat akan dikonfirmasi oleh admin kami lewat WhatsApp sesuai rute yang Anda pilih.",
     },
     {
          question: "Berapa tarif travel per kursi?",
          answer:
               "Tarif dihitung per kursi dan berbeda untuk tiap rute, sudah termasuk tol dan parkir. Lihat tarif tiap rute pada daftar di atas, atau tanyakan langsung ke admin via WhatsApp.",
     },
     {
          question: "Berapa batas maksimal barang bawaan penumpang?",
          answer:
               "Setiap penumpang mendapatkan jatah gratis membawa 1 koper/tas ukuran sedang dan 1 tas kabin/ransel kecil yang bisa dipangku. Jika membawa barang melebihi kapasitas (seperti kardus besar atau hewan peliharaan), harap konfirmasi ke admin terlebih dahulu karena mungkin ada biaya bagasi tambahan.",
     },
     {
          question: "Apakah anak kecil atau balita dikenakan biaya tiket penuh?",
          answer:
               "Anak usia di bawah 3 tahun yang dipangku selama perjalanan tidak dikenakan biaya (gratis). Namun, jika anak membutuhkan kursi sendiri demi kenyamanan dan ruang yang lebih lega, maka akan dikenakan tarif tiket 1 kursi penuh.",
     },
     {
          question: "Bagaimana kebijakan pembatalan atau perubahan jadwal (reschedule)?",
          answer:
               "Berikut ketentuan perubahan jadwal dan pembatalan tiket travel:",
          points: [
               {
                    label: "Perubahan Jadwal (Reschedule)",
                    text: "Dapat dilakukan maksimal 12 jam sebelum jam keberangkatan tanpa biaya tambahan, menyesuaikan ketersediaan kursi di jadwal baru.",
               },
               {
                    label: "Pembatalan",
                    text: "Untuk pembatalan di bawah 6 jam sebelum keberangkatan, tiket yang sudah dibayar tidak dapat dikembalikan (hangus).",
               },
          ],
     },
     {
          question: "Apakah armada travel berhenti untuk istirahat atau makan?",
          answer:
               "Tentu. Untuk kenyamanan penumpang, driver kami akan berhenti di rest area atau rumah makan yang sudah ditentukan agar penumpang dapat ke toilet, beribadah, atau makan. Jumlah dan lokasi pemberhentian menyesuaikan kondisi perjalanan. Anda juga bisa me-request berhenti sejenak untuk ke toilet jika keadaan mendesak.",
     },
     {
          question: "Rute travel apa saja yang tersedia?",
          answer:
               "Travel melayani rute antara Malang, Batu, Surabaya, Pandaan, dan Bandara Juanda. Daftar lengkap rute, jadwal, dan tarifnya ada di bagian atas halaman ini. Kalau rute yang Anda cari belum terdaftar, tanyakan ketersediaannya ke admin lewat WhatsApp.",
     },
     {
          question: "Bagaimana cara memesan travel?",
          answer:
               "Pilih rute dan jam keberangkatan pada daftar rute, lalu tekan tombol Pesan untuk menghubungi admin lewat WhatsApp. Admin akan mengonfirmasi ketersediaan kursi dan titik jemput sebelum perjalanan dipastikan.",
     },
];

const faqJsonLd = {
     "@context": "https://schema.org",
     "@type": "FAQPage",
     mainEntity: faqs.map((item) => {
          const pointsText = item.points?.length
               ? " " +
               item.points
                    .map((p) => `${p.label ? p.label + ": " : ""}${p.text}`)
                    .join(" ")
               : "";
          const closingText = item.closing ? ` ${item.closing}` : "";

          return {
               "@type": "Question",
               name: item.question,
               acceptedAnswer: {
                    "@type": "Answer",
                    text: `${item.answer}${pointsText}${closingText}`,
               },
          };
     }),
};

export default function FaqTravel({ whatsapp }: { whatsapp?: string }) {
     const [openIndex, setOpenIndex] = useState<number | null>(0);

     const toggleFaq = (index: number) => {
          setOpenIndex(openIndex === index ? null : index);
     };

     return (
          <section className="w-full bg-surface py-space-xl">
               <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                         __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
                    }}
               />
               <div className="mx-auto max-w-4xl px-gutter">
                    {/* Header: Disamakan spacing-nya (space-y-2) dan eyebrow bersih tanpa pil */}
                    <div className="mx-auto flex max-w-3xl flex-col items-center space-y-2 pb-space-lg text-center">
                         <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-primary">
                              Pusat Bantuan
                         </span>
                         <h2 className="font-display text-headline-lg font-extrabold tracking-tight text-on-surface">
                              Pertanyaan Seputar Travel Kami
                         </h2>
                         <p className="mx-auto max-w-2xl font-body-md text-body-sm leading-relaxed text-on-surface-variant md:text-body-md">
                              Temukan jawaban untuk pertanyaan yang paling sering diajukan oleh calon penumpang sebelum melakukan pemesanan tiket.
                         </p>
                    </div>

                    {/* Daftar Kartu FAQ */}
                    <div className="space-y-3 md:space-y-space-sm">
                         {faqs.map((item, index) => {
                              const isOpen = openIndex === index;
                              return (
                                   <div
                                        key={index}
                                        className="overflow-hidden rounded-xl border border-surface-container-high/60 bg-surface-container-lowest shadow-2xs transition-all duration-200 md:rounded-2xl"
                                   >
                                        <button
                                             type="button"
                                             onClick={() => toggleFaq(index)}
                                             className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:text-primary md:p-space-md"
                                             aria-expanded={isOpen}
                                             aria-controls={`faq-travel-answer-${index}`}
                                        >
                                             <div className="flex items-center gap-2.5">
                                                  <HelpCircle className="hidden h-5 w-5 shrink-0 text-primary/80 sm:block" />
                                                  <span className="text-sm font-semibold leading-snug text-on-surface md:text-title-md">
                                                       {item.question}
                                                  </span>
                                             </div>
                                             <ChevronDown
                                                  className={`h-4 w-4 shrink-0 text-on-surface-variant transition-transform duration-200 md:h-5 md:w-5 ${isOpen ? "rotate-180 text-primary" : ""
                                                       }`}
                                             />
                                        </button>

                                        {/* Jawaban selalu dirender agar terbaca mesin pencari; yang tertutup memakai atribut hidden */}
                                        <div
                                             id={`faq-travel-answer-${index}`}
                                             role="region"
                                             hidden={!isOpen}
                                             className="border-t border-surface-container-high/40 px-4 pb-4 pt-3 md:px-space-md md:pb-space-md md:pt-space-xs"
                                        >
                                             <div className="space-y-2.5 text-xs leading-relaxed text-on-surface-variant sm:pl-7 md:text-body-md">
                                                  <p>{item.answer}</p>

                                                  {item.points && item.points.length > 0 && (
                                                       <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
                                                            {item.points.map((point, idx) => (
                                                                 <li key={idx}>
                                                                      {point.label && (
                                                                           <strong className="font-semibold text-on-surface">
                                                                                {point.label}:{" "}
                                                                           </strong>
                                                                      )}
                                                                      {point.text}
                                                                 </li>
                                                            ))}
                                                       </ul>
                                                  )}

                                                  {item.closing && <p>{item.closing}</p>}
                                             </div>
                                        </div>
                                   </div>
                              );
                         })}
                    </div>

                    <FaqContactBox
                         whatsapp={whatsapp}
                         message="Halo Admin Raincarnation, saya ingin bertanya seputar layanan travel."
                    />
               </div>
          </section>
     );
}