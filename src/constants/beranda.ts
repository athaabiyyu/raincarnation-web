export type BerandaServiceIcon = "armchair" | "car";
export type BerandaStepIcon = "layers" | "send" | "badge-check";
export type BerandaWhyIcon =
     | "badge-check"
     | "smile"
     | "shield-check"
     | "message-square-text";

export type FaqPoint = {
     label?: string;
     text: string;
};

export type FaqItem = {
     question: string;
     answer: string;
     points?: FaqPoint[];
     closing?: string;
};

export const berandaHero = {
     titleStart: "Sewa Mobil & Travel Antar Kota",
     titleHighlight: "di Malang, Batu & Surabaya",
     titleEnd: "",
     image: {
          src: "/images/og-sewa-mobil.jpg",
          alt: "Armada sewa mobil Raincarnation Indonesia",
     },
     imageCard: {
          tag: "PILIHAN SEWA FLEKSIBEL",
          title: "Sewa Mobil Sesuai Kebutuhan",
          description:
               "Dengan sopir di Malang, Batu, dan Surabaya; lepas kunci di Malang dan Batu. Rute bebas lewat pilihan rute custom.",
     },
     description:
          "Butuh kendaraan untuk perjalanan di Malang, Batu, atau Surabaya? Sewa mobil dengan sopir tersedia di ketiga kota, sedangkan lepas kunci tersedia di Malang dan Batu. Untuk travel per kursi, pilih rute dan titik jemput yang tersedia.",
     unitLabel: "Armada siap digunakan",
     stats: [
          { value: "24 Jam", label: "Admin via WhatsApp" },
          { value: "600+", label: "Destinasi telah dilayani" },
     ],
};

export const berandaBooking = {
     regulerTab: "Travel",
     carterTab: "Sewa Mobil",
};

export const berandaServices = {
     title: "Sewa Mobil & Travel",
     description:
          "Rental mobil dengan sopir atau lepas kunci, dan travel. Pilih layanan kami sesuai kebutuhan Anda.",
     items: [
          {
               icon: "car",
               tag: "SEWA MOBIL",
               title: "Sewa Mobil Malang, Batu & Surabaya",
               description:
                    "Dengan sopir di Malang, Batu, dan Surabaya; lepas kunci di Malang dan Batu.",
               points: [
                    "Dengan Driver : Paket All In (Unit, BBM, Driver, Makan driver, Tol, Parkir) atau Non All In (Unit, BBM, Driver)",
                    "Lepas Kunci : 12 jam, bulanan, atau tahunan (Malang dan Batu)",
                    {
                         text: "Syarat Lepas Kunci : KTP, SIM A, syarat tambahan, dan deposit",
                         href: "/syarat-sewa-mobil-lepas-kunci",
                    },
               ],
               button: "Lihat Pilihan Sewa Mobil",
               href: "/sewa-mobil",
               featured: true,
          },
          {
               icon: "armchair",
               tag: "TRAVEL",
               title: "Travel per Kursi",
               description:
                    "Perjalanan antarkota per kursi untuk rute tetap.",
               points: [
                    "Tarif per kursi, tol dan parkir sudah termasuk",
                    "Dijemput dan diantar di titik tertentu di tiap kota",
                    "Rute tetap: Malang, Batu, Surabaya, Pandaan, Juanda",
               ],
               button: "Lihat Jadwal & Rute Travel",
               href: "/travel",
               featured: false,
          },
     ] satisfies {
          icon: BerandaServiceIcon;
          tag: string;
          title: string;
          description: string;
          points: (string | { text: string; href: string })[];
          button: string;
          href: string;
          featured: boolean;
     }[],
};

export const berandaSteps = {
     eyebrow: "CARA PESAN",
     title: "3 Langkah Pesan Sewa Mobil dan Travel via WhatsApp",
     description:
          "Pemesanan dilakukan lewat WhatsApp bersama admin Raincarnation.",
     steps: [
          {
               icon: "layers",
               title: "Pilih Layanan",
               description:
                    "Tentukan sewa mobil atau travel per kursi sesuai kebutuhan perjalanan Anda.",
          },
          {
               icon: "send",
               title: "Kirim Kebutuhan Anda",
               description:
                    "Sebutkan tanggal, rute, serta armada atau jumlah kursi yang dibutuhkan lewat WhatsApp.",
          },
          {
               icon: "badge-check",
               title: "Admin Konfirmasi",
               description:
                    "Admin mengonfirmasi ketersediaan dan total biaya.",
          },
     ] satisfies {
          icon: BerandaStepIcon;
          title: string;
          description: string;
     }[],
};

export const berandaWhy = {
     eyebrow: "Sewa Mobil & Travel yang Transparan",
     title: "Mengapa Memilih Raincarnation?",
     description:
          "Rincian layanan sewa mobil dan travel ditulis jelas sejak awal, jadi Anda tahu apa yang termasuk sebelum memesan.",
     button: "Hubungi Admin Reservasi",
     message: "Halo Admin Raincarnation, saya ingin tanya reservasi.",
     items: [
          {
               icon: "badge-check",
               title: "Rincian Tarif Jelas",
               description:
                    "Rincian yang termasuk ditulis jelas. Tarif travel sudah termasuk tol dan parkir.",
          },
          {
               icon: "smile",
               title: "Admin WhatsApp 24 Jam",
               description:
                    "Hubungi admin lewat WhatsApp kapan saja, 24 jam setiap hari.",
          },
          {
               icon: "shield-check",
               title: "Armada Sesuai Kebutuhan",
               description:
                    "Pilih unit sesuai kapasitas penumpang dan koper, lalu cek ketersediaannya ke admin.",
          },
          {
               icon: "message-square-text",
               title: "Pilihan Layanan Lengkap",
               description:
                    "Sewa mobil dengan sopir, lepas kunci, carter satu arah, dan travel per kursi.",
          },
     ] satisfies {
          icon: BerandaWhyIcon;
          title: string;
          description: string;
     }[],
};

export const berandaFaq = {
     eyebrow: "PERTANYAAN UMUM",
     title: "Pertanyaan Seputar Sewa Mobil dan Travel",
     description:
          "Pilih layanan yang sesuai, cek area dan rute, lalu siapkan pemesanan Anda.",
     items: [
          {
               question: "Apa perbedaan sewa mobil dan travel per kursi?",
               answer:
                    "Sewa mobil menyediakan satu kendaraan untuk perjalanan privat. Dengan sopir tersedia di Malang, Batu, dan Surabaya; lepas kunci tersedia di Malang dan Batu. Travel per kursi mengikuti rute tetap dengan titik jemput dan antar tertentu.",
          },
          {
               question: "Kapan layanan sewa mobil beroperasi?",
               answer:
                    "Layanan sewa mobil beroperasi pukul 05.00 sampai 22.00. Admin WhatsApp dapat dihubungi 24 jam setiap hari.",
          },
          {
               question: "Apakah travel per kursi menjemput sampai rumah?",
               answer:
                    "Tidak. Travel menjemput dan mengantar di titik tertentu, bukan di alamat rumah:",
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
                    "Titik pastinya dikonfirmasi admin lewat WhatsApp sebelum keberangkatan.",
          },
          {
               question: "Di mana saya bisa melihat tarif dan ketersediaan?",
               answer:
                    "Harga yang tersedia ditampilkan pada kartu armada dan rute di halaman ini. Gunakan form pemesanan untuk mengirim tanggal dan kebutuhan perjalanan; admin akan mengonfirmasi ketersediaan serta tarif akhir.",
          },
          {
               question: "Bagaimana cara memesan sewa mobil atau travel?",
               answer:
                    "Pilih jenis layanan pada form pemesanan di bagian atas, isi detail perjalanan, lalu kirim permintaan melalui WhatsApp. Admin akan membantu mengonfirmasi pemesanan Anda.",
          },
     ] satisfies FaqItem[],
};