export const sewaMobilHero = {
     tagline: "Satu Armada Khusus Rombongan Anda",
     highlightChip: "Tanpa Penumpang Campuran",
     description:
          "Raincarnation menyediakan beberapa pilihan paket sewa mobil untuk Anda di titik sewa Malang, Batu, dan Surabaya. Admin bisa dihubungi 24 jam lewat WhatsApp.",
     stats: [
          { value: "4 Paket", label: "Carter Drop Off, All In, Non All In, Lepas Kunci" },
          { value: "Admin 24 Jam", label: "Pesan via WhatsApp" },
          { value: "Rute Fleksibel", label: "Malang, Batu, Surabaya, atau rute lain" },
     ],
     primaryCta: {
          label: "Simulasi & Cek Tarif",
          href: "#simulasi-carter",
     },
     whatsappCta: {
          label: "Chat WhatsApp Admin",
          message:
               "Halo Admin Raincarnation, saya ingin konsultasi sewa 1 mobil penuh carter drop.",
     },
     regularLink: {
          text: "Tidak butuh satu mobil penuh?",
          label: "Lihat Layanan Travel Kami",
          href: "/travel",
     },
};

export const sewaMobilPackages = {
     eyebrow: "Kategori Fleksibel",
     title: "Pilihan Paket Sewa Mobil Kami",
     description:
          "Titik sewa kami ada di Malang, Batu, dan Surabaya, dengan rute yang bisa disesuaikan."
};

export const sewaMobilFleet = {
     eyebrow: "Katalog Armada",
     title: "Pilihan Armada Sewa Mobil",
     description:
          "Pilih unit sesuai jumlah penumpang dan bagasi, untuk sewa lepas kunci maupun dengan sopir. Tanyakan ketersediaan dan tarifnya lewat WhatsApp.",
     selectLabel: "Pilih Unit",
     seeAll: {
          label: "Lihat Semua Unit Armada",
          href: "/armada",
     },
     customCard: {
          eyebrow: "Unit Lainnya",
          title: "Butuh Unit yang Belum Tampil?",
          description:
               "Tidak menemukan unit yang Anda cari? Sebutkan jumlah penumpang dan kebutuhan perjalanan Anda, admin akan cek unit yang tersedia.",
          buttonLabel: "Tanyakan Unit Lain",
          message:
               "Halo Admin Raincarnation, saya butuh ketersediaan unit lain di luar katalog.",
     },
};

export type SewaMobilPillarIcon = "clock" | "route" | "lock" | "smile";

export const sewaMobilPillars = {
     eyebrow: "Keunggulan Layanan",
     title: "Keuntungan Sewa Mobil di Raincarnation",
     description:
          "Satu mobil khusus untuk Anda, dengan sopir atau lepas kunci, dan rute yang bisa disesuaikan dengan rencana perjalanan.",
     items: [
          {
               icon: "clock" as SewaMobilPillarIcon,
               title: "Jadwal Fleksibel",
               description:
                    "Waktu penjemputan atau pengambilan unit diatur sesuai kebutuhan Anda, lalu dikonfirmasi bersama admin.",
          },
          {
               icon: "route" as SewaMobilPillarIcon,
               title: "Rute Sesuai Rencana",
               description:
                    "Carter Drop Off, All In, dan Non All In tersedia untuk Malang, Batu, dan Surabaya. Lepas Kunci untuk Malang dan Batu; tarif luar kota hubungi admin. Custom rute tersedia untuk All In dan Non All In, dengan biaya tambahan jika singgah di kota lain.",
          },
          {
               icon: "lock" as SewaMobilPillarIcon,
               title: "Privasi Terjaga",
               description:
                    "Satu mobil khusus rombongan Anda tanpa penumpang lain. Bebas ngobrol, beristirahat, memutar musik, atau meeting santai.",
          },
          {
               icon: "smile" as SewaMobilPillarIcon,
               title: "Dengan Sopir atau Lepas Kunci",
               description:
                    "Butuh sopir? Pilih Carter Drop Off, All In, atau Non All In. Ingin menyetir sendiri? Pilih Lepas Kunci dengan KTP dan SIM A yang masih berlaku.",
          },
     ],
};

export const sewaMobilForm = {
     eyebrow: "Tarif & Reservasi",
     title: "Siap Jalan? Cek Tarif & Mobil di Sini",
     description:
          "Isi form sederhana di samping. Rincian pesanan akan dirapikan otomatis sehingga langsung terbaca jelas oleh Admin WhatsApp Raincarnation untuk konfirmasi.",
     emergency: {
          question: "Butuh Penanganan Cepat Hari Ini?",
          linkLabel: "Telepon / WhatsApp Admin 24 Jam",
          message: "Halo Admin Raincarnation, saya butuh penanganan cepat hari ini.",
     },
     labels: {
          packageType: "Jenis layanan",
          fleet: "Pilihan Armada",
          origin: "Kota Asal",
          destination: "Kota Tujuan",
          date: "Tanggal Berangkat",
          time: "Jam Berangkat",
          passengers: "Jumlah Penumpang dan Koper",
          notes: "Catatan Rute / Permintaan Khusus (Opsional)",
     },
     placeholders: {
          origin: "Kota atau alamat penjemputan",
          destination: "Kota atau tempat tujuan",
          passengers: "Jumlah orang dan jumlah koper",
          notes: "Tulis permintaan khusus bila ada",
     },
     otherOption: "Lainnya / Belum yakin",
     previewLabel: "Format Reservasi WhatsApp Otomatis:",
     submitLabel: "Reservasi Sekarang",
     footnote:
          "Tanpa komitmen uang muka sebelum unit & driver dikonfirmasi oleh admin kami.",
};

export const sewaMobilFormIntro = {
     eyebrow: "Simulasi Tarif",
     title: "Cek Tarif Sewa Mobil Anda",
     description:
          "Pilih paket sewa, armada, dan rute perjalanan, lalu isi tanggal dan jam untuk melihat estimasi tarif dan melanjutkan pemesanan melalui WhatsApp.",
} as const;

// BELUM DIKONFIRMASI BOS: rincian "termasuk" mengikuti informasi bos sesi 18; nama paket Carter harus sama persis dengan paket_sewa di CMS (rute-carter).
export type SewaMobilPackageKind =
     | "drop-off"
     | "all-in"
     | "non-all-in"
     | "lepas-kunci";

export type SewaMobilRouteScope = "dalam-kota" | "luar-kota";

const sewaMobilCityRoutes = [
     { label: "Malang" },
     { label: "Batu" },
     { label: "Surabaya" },
];

export const sewaMobilPackageConfig = {
     askAdminText: "Tanyakan harga ke admin",
     packages: [
          {
               kind: "drop-off" as SewaMobilPackageKind,
               name: "Carter Drop Off 1 Arah",
               includes: ["Unit", "BBM", "Driver"],
          },
          {
               kind: "all-in" as SewaMobilPackageKind,
               name: "Sewa Mobil All In",
               duration: "1 hari",
               priceUnit: "/hari",
               routes: sewaMobilCityRoutes,
               customRouteLabel: "Custom rute",
               includes: [
                    "Unit",
                    "BBM",
                    "Driver",
                    "Makan driver",
                    "Tol",
                    "Parkir",
               ],
               excludes: [] as string[],
          },
          {
               kind: "non-all-in" as SewaMobilPackageKind,
               name: "Sewa Mobil Non All In",
               duration: "1 hari",
               priceUnit: "/hari",
               routes: sewaMobilCityRoutes,
               customRouteLabel: "Custom rute",
               includes: ["Unit", "BBM", "Driver"],
               excludes: [] as string[],
          },
          {
               kind: "lepas-kunci" as SewaMobilPackageKind,
               name: "Sewa Mobil Lepas Kunci",
               durations: [
                    { value: "12-jam", label: "12 jam", priceUnit: "/12 jam" },
                    { value: "bulanan", label: "Bulanan", priceUnit: "/bulan" },
                    { value: "tahunan", label: "Tahunan", priceUnit: "/tahun" },
               ],
               routes: [
                    {
                         label: "Dalam kota (Malang, Batu)",
                         value: "Dalam kota",
                    },
               ],
               customRouteLabel: "Luar kota",
               includes: ["Unit", "Biaya cuci"],
               excludes: ["Ongkos pengantaran"],
          },
     ],
     labels: {
          fleet: "Armada",
          duration: "Durasi",
          route: "Rute",
          passengers: "Jumlah Penumpang",
          customRoute: "Rute yang diinginkan",
          includes: "Sudah termasuk",
          excludes: "Tidak termasuk",
          withDriver: "Dengan sopir",
          driverAddOn: "Tambahan driver",
     },
     placeholders: {
          passengers: "Jumlah penumpang",
          customRoute: "Contoh: Malang - Bromo - Malang",
     },
};
