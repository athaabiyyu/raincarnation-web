"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { berandaFaq } from "@/constants/beranda";
import type { FaqItem } from "@/constants/beranda";
import FaqContactBox from "@/components/ui/FaqContactBox";

export default function BerandaFaq({
     whatsapp,
     items,
}: {
     whatsapp?: string;
     items?: FaqItem[];
}) {
     const faqItems = items ?? berandaFaq.items;
     const [openIndex, setOpenIndex] = useState<number | null>(0);

     const toggleFaq = (index: number) => {
          setOpenIndex(openIndex === index ? null : index);
     };

     return (
          <section className="w-full bg-surface py-space-xl">
               <div className="mx-auto flex max-w-4xl flex-col gap-space-lg px-gutter">
                    {/* Header Section (Centered & Optimized Width) */}
                    <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-space-sm text-center">
                         <span className="mb-0.5 font-label-sm text-label-sm font-bold uppercase tracking-wider text-primary">
                              {berandaFaq.eyebrow}
                         </span>
                         <h2 className="font-display text-headline-lg font-extrabold tracking-tight text-on-surface">
                              {berandaFaq.title}
                         </h2>
                         <p className="mx-auto w-full max-w-2xl font-body-md text-body-sm text-on-surface-variant leading-relaxed pt-1 text-center md:text-body-md md:max-w-3xl">
                              {berandaFaq.description}
                         </p>
                    </div>

                    {/* Daftar Kartu FAQ */}
                    <div className="space-y-3 md:space-y-space-sm">
                         {faqItems.map((item, index) => {
                              const isOpen = openIndex === index;
                              return (
                                   <div
                                        key={index}
                                        className="overflow-hidden rounded-xl border border-surface-container-high/60 bg-surface-container-low shadow-2xs transition-all duration-200 md:rounded-2xl"
                                   >
                                        <button
                                             type="button"
                                             onClick={() => toggleFaq(index)}
                                             className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:text-primary md:p-space-md"
                                             aria-expanded={isOpen}
                                             aria-controls={`faq-answer-${index}`}
                                        >
                                             <div className="flex items-center gap-2.5">
                                                  <HelpCircle className="hidden sm:block h-5 w-5 shrink-0 text-primary/80" />
                                                  <span className="text-sm font-semibold text-on-surface leading-snug md:text-title-md">
                                                       {item.question}
                                                  </span>
                                             </div>
                                             <ChevronDown
                                                  className={`h-4 w-4 shrink-0 text-on-surface-variant transition-transform duration-200 md:h-5 md:w-5 ${isOpen ? "rotate-180 text-primary" : ""
                                                       }`}
                                             />
                                        </button>
                                        <div
                                             id={`faq-answer-${index}`}
                                             role="region"
                                             hidden={!isOpen}
                                             className="border-t border-surface-container-high/40 px-4 pb-4 pt-3 md:px-space-md md:pb-space-md md:pt-space-xs"
                                        >
                                             <div className="space-y-2.5 text-xs text-on-surface-variant leading-relaxed sm:pl-7 md:text-body-md">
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

                    {/* Kontak Admin */}
                    <FaqContactBox whatsapp={whatsapp} className="mt-0" />
               </div>
          </section>
     );
}