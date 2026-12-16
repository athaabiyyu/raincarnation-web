// Klaim tanpa bukti sudah dibuang (11 Des 2026). Tambahkan hanya yang bisa dibuktikan.
// Fakta: travel dijemput dan diantar di titik tertentu; sewa mobil bisa diantar
// (ongkos pengantaran belum termasuk); lepas kunci hanya Malang dan Batu;
// layanan sewa 05.00-22.00, chat admin 24 jam.

export type TentangKamiIcon =
     | "users"
     | "route"
     | "clock"
     | "headset"
     | "shield"
     | "receipt"
     | "home"
     | "message"
     | "badge"
     | "heart"
     | "wallet"
     | "building"
     | "car"
     | "idcard";

export const tentangKamiMeta = {
     title: "Tentang Raincarnation | Sewa Mobil & Travel Malang",
     description:
          "Kenali Raincarnation: travel per kursi dan sewa mobil di Malang, Batu, dan Surabaya. Pesan lewat WhatsApp.",
     ogAlt: "Interior armada Raincarnation",
};

export const tentangKamiHero = {
     badge: "Tentang Raincarnation",
     titleStart: "Sewa Mobil dan Travel untuk ",
     titleHighlight: "Perjalanan",
     titleEnd: " Anda di Jawa Timur",
     description:
          "Layanan travel per kursi dan sewa mobil di Malang, Batu, dan Surabaya. Travel menjemput dan mengantar di titik tertentu, sewa mobil bisa diantar ke tempat Anda, dan semua pesanan diurus lewat WhatsApp.",
     whatsappLabel: "Hubungi Admin WhatsApp",
     whatsappMessage:
          "Halo Admin Raincarnation, saya ingin tanya layanan travel dan sewa mobil.",
     philosophyLabel: "Kenali Layanan Kami",
     badges: [
          { icon: "message" as TentangKamiIcon, label: "Admin Chat 24 Jam" },
          { icon: "car" as TentangKamiIcon, label: "Lepas Kunci Malang & Batu" },
          { icon: "receipt" as TentangKamiIcon, label: "Rincian Paket Jelas" },
     ],
     image: {
          src: "/images/interior-armada.webp",
          alt: "Interior armada Raincarnation",
          tag: "Armada Raincarnation",
          rating: "Chat 24 Jam",
          title: "Pesan Lewat WhatsApp",
          description:
               "Titik jemput, ketersediaan, dan tarif dikonfirmasi admin.",
     },
};

export const tentangKamiStats = {
     eyebrow: "Sekilas Layanan",
     title: "Yang Kami Layani",
     items: [
          {
               icon: "route" as TentangKamiIcon,
               // Angka rute diisi dari CMS di page.tsx; ini teks cadangan.
               value: "Antarkota",
               label: "Rute Travel",
               description:
                    "Menghubungkan Malang, Batu, Surabaya, Juanda, dan Pandaan.",
          },
          {
               icon: "car" as TentangKamiIcon,
               value: "4",
               label: "Pilihan Paket Sewa",
               description:
                    "All In, Non All In, Lepas Kunci, dan Carter Drop Off 1 Arah.",
          },
          {
               icon: "building" as TentangKamiIcon,
               value: "2",
               label: "Lokasi Garasi",
               description: "Garasi di Kota Batu dan Surabaya.",
          },
          {
               icon: "headset" as TentangKamiIcon,
               value: "24 Jam",
               label: "Chat Admin",
               description: "Admin bisa dihubungi lewat WhatsApp kapan saja.",
          },
     ],
};

export const tentangKamiStory = {
     eyebrow: "Layanan Kami",
     title: "Travel per Kursi dan Sewa Mobil dalam Satu Tempat",
     paragraphs: [
          "Raincarnation melayani travel per kursi antar kota untuk rute Malang, Batu, Surabaya, Pandaan, dan Bandara Juanda.",
          "Untuk sewa mobil, tersedia pilihan dengan sopir di Malang, Batu, dan Surabaya, serta lepas kunci di Malang dan Batu.",
          "Pemesanan dilakukan lewat WhatsApp. Admin mengonfirmasi ketersediaan, titik jemput, dan tarif sebelum Anda berangkat.",
     ],
     highlights: [
          { title: "Tol & Parkir Termasuk", description: "Tarif travel per kursi sudah termasuk biaya tol dan parkir." },
          { title: "Titik Jemput Jelas", description: "Travel menjemput dan mengantar di titik tertentu di tiap kota." },
     ],
     bullets: [
          "Travel antar jemput di titik tertentu tiap kota",
          "Sewa mobil bisa diantar, ongkos pengantaran belum termasuk",
          "Tarif jelas per rute, rincian dikonfirmasi admin",
          "Bagasi travel: 1 koper atau tas sedang dan 1 tas kabin",
     ],
     image: {
          src: "/images/interior-armada.webp",
          alt: "Kabin armada Raincarnation",
     },
};

export const tentangKamiValues = {
     eyebrow: "Cara Kami Melayani",
     title: "4 Hal yang Anda Dapatkan",
     description: "Gambaran layanan sebelum Anda memesan.",
     items: [
          {
               icon: "car" as TentangKamiIcon,
               title: "Pilihan Sesuai Kebutuhan",
               description:
                    "Pesan kursi travel, sewa mobil dengan sopir, atau lepas kunci di Malang dan Batu.",
               footer: "Travel dan Sewa Mobil",
          },
          {
               icon: "receipt" as TentangKamiIcon,
               title: "Rincian Sebelum Berangkat",
               description:
                    "Tarif dan hal yang termasuk dalam paket dikonfirmasi admin sebelum Anda berangkat.",
               footer: "Dikonfirmasi Admin",
          },
          {
               icon: "home" as TentangKamiIcon,
               title: "Titik Jemput & Antar yang Jelas",
               description:
                    "Travel kami menjemput dan mengantar penumpang di titik tertentu di tiap kota. Titik pastinya dikonfirmasi admin lewat WhatsApp.",
               footer: "Dikonfirmasi Sebelum Berangkat",
          },
          {
               icon: "message" as TentangKamiIcon,
               title: "Pemesanan via WhatsApp",
               description:
                    "Admin membantu memilih rute atau paket dan menjawab pertanyaan Anda.",
               footer: "Chat 24 Jam",
          },
     ],
};

export const tentangKamiCompany = {
     badge: "Informasi Layanan",
     title: "Lokasi dan Jam Layanan Raincarnation",
     description: "Hal yang perlu Anda tahu sebelum memesan.",
     items: [
          { icon: "building" as TentangKamiIcon, title: "Garasi Batu", description: "Jl. Torongrejo, Kec. Junrejo, Kota Batu." },
          { icon: "building" as TentangKamiIcon, title: "Garasi Surabaya", description: "Jl. Baruk Barat VIII No.A-103, Rungkut, Surabaya." },
          { icon: "clock" as TentangKamiIcon, title: "Jam Layanan Sewa", description: "Pukul 05.00 sampai 22.00. Chat admin 24 jam." },
          { icon: "idcard" as TentangKamiIcon, title: "Syarat Lepas Kunci", description: "Dokumen utama KTP dan SIM A yang masih berlaku." },
     ],
     summary: {
          title: "Raincarnation",
          subtitle: "Travel & Sewa Mobil",
          rows: [
               { label: "Cakupan Wilayah", value: "Malang, Batu, Surabaya, Juanda, Pandaan" },
               { label: "Jenis Layanan", value: "Travel per Kursi & Sewa Mobil" },
               { label: "Armada Pilihan", value: "Alphard, Hiace, Innova, Avanza, Brio, Calya" },
          ],
          contactLabel: "Konsultasi Layanan",
          contactButton: "Chat WhatsApp Admin",
          contactMessage: "Halo Admin Raincarnation, saya ingin konsultasi layanan.",
     },
};