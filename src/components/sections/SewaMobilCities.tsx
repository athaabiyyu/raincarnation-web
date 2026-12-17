import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

const cities = [
     {
          name: "Malang & Batu",
          description:
               "Sewa mobil dengan sopir (All In, Non All In, dan Carter Drop Off) serta sewa mobil lepas kunci untuk Malang dan Batu.",
          href: "/sewa-mobil-malang",
          linkLabel: "Lihat Sewa Mobil Malang & Batu",
     },
     {
          name: "Surabaya",
          description:
               "Sewa mobil dengan sopir (All In, Non All In, dan Carter Drop Off) untuk Surabaya.",
          href: "/sewa-mobil-surabaya",
          linkLabel: "Lihat Sewa Mobil Surabaya",
     },
];

export default function SewaMobilCities() {
     return (
          <section className="w-full bg-surface-container-low py-space-xl">
               <div className="mx-auto flex max-w-6xl flex-col gap-space-lg px-gutter">
                    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-space-sm text-center">
                         <span className="mb-0.5 font-label-sm text-label-sm font-bold uppercase tracking-wider text-primary">
                              PILIH KOTA
                         </span>
                         <h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight text-on-surface">
                              Sewa Mobil di Kota Anda
                         </h2>
                         <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant pt-1">
                              Pilih kota untuk melihat paket, armada, dan pertanyaan yang
                              khusus untuk kota tersebut.
                         </p>
                    </div>

                    <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
                         {cities.map((city) => (
                              <Link
                                   key={city.href}
                                   href={city.href}
                                   className="group flex h-full flex-col justify-between gap-space-md rounded-3xl border border-surface-container-high/80 bg-surface-container-lowest p-6 shadow-xs transition-all duration-300 hover:border-primary/40 hover:shadow-xl"
                              >
                                   <div className="flex flex-col gap-space-sm">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-container-high text-primary shadow-xs transition-all duration-300 group-hover:bg-primary-container group-hover:text-on-primary">
                                             <MapPin size={24} aria-hidden="true" />
                                        </div>
                                        <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                                             {city.name}
                                        </h3>
                                        <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                                             {city.description}
                                        </p>
                                   </div>
                                   <span className="inline-flex items-center gap-2 font-label-md text-label-md font-bold text-primary">
                                        {city.linkLabel}
                                        <ArrowRight
                                             size={18}
                                             className="transition-transform group-hover:translate-x-1"
                                             aria-hidden="true"
                                        />
                                   </span>
                              </Link>
                         ))}
                    </div>
               </div>
          </section>
     );
}