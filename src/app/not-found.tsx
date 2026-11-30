import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
     title: "Halaman Tidak Ditemukan | Raincarnation",
};

export default function NotFound() {
     return (
          <main className="w-full bg-surface">
               <section className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-gutter py-16 text-center md:gap-6 md:py-24">
                    <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-primary">
                         Error 404
                    </span>
                    <h1 className="font-display text-display font-extrabold tracking-tight text-on-surface">
                         Halaman Tidak Ditemukan
                    </h1>
                    <p className="max-w-xl font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
                         Halaman yang Anda buka tidak tersedia atau sudah dipindahkan. Silakan
                         kembali ke halaman beranda.
                    </p>
                    <Link
                         href="/"
                         className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-primary px-8 py-3 font-label-md text-label-md font-semibold text-on-primary shadow-md transition-all hover:bg-primary/90 sm:w-auto"
                    >
                         Kembali ke Beranda
                    </Link>
               </section>
          </main>
     );
}