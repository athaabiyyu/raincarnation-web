import type { Metadata } from "next";
import Link from "next/link";
import {
	CheckCircle,
	Clock,
	Key,
	UserCheck,
	ChevronRight,
	MessageSquareText,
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
import { sewaMobilPackageConfig } from "@/constants/sewa-mobil";
import { getSiteConfig } from "@/lib/wordpress/config";
import { getArmadaList } from "@/lib/wordpress/armada";
import { buildWhatsAppUrl } from "@/utils/whatsapp";
import { lowestPrice, formatRupiah } from "@/utils/price";
import type { Armada } from "@/types/armada";

const title = "Rental Mobil Malang | Informasi Layanan & Pemesanan | Raincarnation";
const description =
	"Cek informasi layanan rental mobil di Malang dan Batu dari Raincarnation. Tanyakan pilihan unit, rute, tarif, dan ketersediaan kepada admin.";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/sewa-mobil-malang" },
	openGraph: {
		type: "website",
		locale: "id_ID",
		siteName: siteConfig.name,
		url: "/sewa-mobil-malang",
		title,
		description,
		images: [
			{
				url: "/images/og-sewa-mobil.jpg",
				width: 1200,
				height: 670,
				alt: "Armada sewa mobil Raincarnation Indonesia",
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

function sortByLowestPrice(armada: Armada[]): Armada[] {
	const lowest = (item: Armada) =>
		lowestPrice([
			item.acf?.harga,
			item.acf?.harga_all_in,
			item.acf?.harga_non_all_in,
		]) ?? Number.MAX_SAFE_INTEGER;

	return [...armada].sort((a, b) => lowest(a) - lowest(b));
}

function buildFaqs(armada: Armada[]): FaqItem[] {
	const lepasKunci = price(armada.map((item) => item.acf?.harga));
	const bulanan = price(
		armada.map((item) => item.acf?.harga_lepas_kunci_bulanan),
	);
	const tahunan = price(
		armada.map((item) => item.acf?.harga_lepas_kunci_tahunan),
	);
	const allIn = price(armada.map((item) => item.acf?.harga_all_in));
	const nonAllIn = price(armada.map((item) => item.acf?.harga_non_all_in));

	const dayParts: string[] = [];
	if (lepasKunci) dayParts.push(`Lepas Kunci per 12 jam mulai ${lepasKunci}.`);
	if (allIn) dayParts.push(`All In per hari mulai ${allIn}.`);
	if (nonAllIn) dayParts.push(`Non All In per hari mulai ${nonAllIn}.`);
	dayParts.push("Harga tergantung unit. Tanyakan tarif terbaru ke admin lewat WhatsApp.");

	const longTermParts: string[] = [];
	longTermParts.push(
		bulanan
			? `bulanan mulai ${bulanan} per bulan`
			: "tersedia bulanan dengan tarif sesuai unit",
	);
	longTermParts.push(
		tahunan
			? `tahunan mulai ${tahunan} per tahun`
			: "tersedia tahunan dengan tarif sesuai unit",
	);

	return [
		{
			question: "Sewa mobil Malang per hari berapa?",
			answer: dayParts.join(" "),
		},
		{
			question: "Berapa tarif sewa Lepas Kunci bulanan dan tahunan?",
			answer: `Lepas Kunci ${longTermParts.join(" dan ")}. Tarif bergantung pada unit; tanyakan harga serta ketentuannya kepada admin lewat WhatsApp.`,
		},
		{
			question: "Apa perbedaan paket All In dan Non All In?",
			answer:
				"All In per hari mencakup unit, BBM, sopir, makan sopir, tol, dan parkir. Non All In per hari mencakup unit, BBM, dan sopir; makan sopir, tol, dan parkir tidak termasuk.",
		},
		{
			question: "Apa syarat Lepas Kunci dan bagaimana ketentuan deposit?",
			answer:
				"Siapkan KTP dan SIM A yang masih berlaku. Deposit ditentukan berdasarkan jenis kendaraan, durasi sewa, hasil verifikasi, wilayah penggunaan, dan risiko operasional. Deposit dikembalikan setelah kendaraan diperiksa dan kewajiban penyewa diselesaikan; potongan disertai rincian dan bukti pendukung.",
			link: {
				label: "Baca ketentuan uang muka dan deposit",
				href: "/syarat-sewa-mobil-lepas-kunci#uang-muka-deposit",
			},
		},
		{
			question: "Bagaimana ketentuan DP dan pembayaran?",
			answer:
				"Untuk sewa bulanan, pembayaran periode pertama dilakukan sebelum kendaraan diserahkan. Sewa tahunan mengikuti termin dalam kontrak. Reservasi sah setelah pembayaran diterima dan dikonfirmasi Raincarnation. Tanyakan metode pembayaran serta ketentuan untuk durasi lain kepada admin.",
			link: {
				label: "Lihat ketentuan uang muka",
				href: "/syarat-sewa-mobil-lepas-kunci#uang-muka-deposit",
			},
		},
		{
			question: "Bagaimana ketentuan pembatalan sewa?",
			answer:
				"Pembatalan disampaikan secara tertulis. DP dan biaya pembatalan mengikuti kebijakan yang diinformasikan sebelum transaksi; untuk sewa bulanan dan tahunan, ketentuannya mengacu pada klausul pengakhiran kontrak.",
			link: {
				label: "Baca ketentuan pembatalan",
				href: "/syarat-sewa-mobil-lepas-kunci#keterlambatan-pembatalan",
			},
		},
		{
			question: "Apakah unit bisa diantar di Malang dan Batu?",
			answer:
				"Unit dapat diantar di area layanan Malang dan Batu atau diambil di garasi Raincarnation di Torongrejo, Kota Batu. Titik serah-terima dan biaya pengantaran dikonfirmasi admin sesuai lokasi.",
		},
		{
			question: "Apakah tersedia mobil matic dan mobil listrik?",
			answer:
				"Unit matic dan mobil listrik tersedia. Tanyakan pilihan unit dan ketersediaannya kepada admin lewat WhatsApp.",
		},
		{
			question: "Kapan layanan sewa mobil dan admin WhatsApp tersedia?",
			answer:
				"Layanan sewa mobil beroperasi pukul 05.00 sampai 22.00. Admin melayani chat WhatsApp 24 jam.",
		},
	];
}

const serviceBlocks: CityInfoBlock[] = [
	{
		eyebrow: "PILIHAN SEWA FLEKSIBEL",
		heading: "Pilihan Sewa Mobil di Malang dan Batu",
		subheading: "Pilih jenis layanan dan durasi sewa sesuai kebutuhan perjalanan Anda.",
		items: [
			{
				title: "Lepas Kunci (Tanpa Sopir)",
				text: "Mobil dikemudikan sendiri. Tersedia per 12 jam, bulanan, atau tahunan. Harga bergantung pada unit dan durasi; biaya pengantaran dikonfirmasi admin sesuai titik serah-terima.",
			},
			{
				title: "All In (Dengan Sopir)",
				text: "Sewa mobil dengan sopir, harga per hari. Termasuk unit, BBM, sopir, makan sopir, tol, dan parkir.",
			},
			{
				title: "Non All In (Dengan Sopir)",
				text: "Sewa mobil dengan sopir, harga per hari. Termasuk unit, BBM, dan sopir. Makan sopir, tol, dan parkir tidak termasuk.",
			},
			{
				title: "Carter Drop Off 1 Arah",
				text: "Harga per rute. Termasuk unit, BBM, dan sopir.",
			},
		],
		paragraphs: [
			"Rute dapat disesuaikan dengan kebutuhan. Cakupan rute dan biaya pengantaran bergantung pada titik perjalanan; konfirmasikan kepada admin. Durasi lain bisa ditanyakan ke admin.",
		],
	},
];

const detailBlocks: CityInfoBlock[] = [
	{
		icon: "map",
		heading: "Area Layanan Malang & Batu dan Titik Pengambilan",
		paragraphs: [
			"Garasi Raincarnation berada di Torongrejo, Kota Batu. Unit dapat diantar di area layanan Malang dan Batu atau diambil di garasi. Titik serah-terima dan biaya pengantaran dikonfirmasi admin sesuai lokasi.",
		],
	},
	{
		icon: "file",
		heading: "Syarat Sewa Mobil Lepas Kunci",
		paragraphs: [
			"Siapkan KTP dan SIM A yang masih berlaku. Syarat tambahan dan ketentuan deposit berlaku. Lepas Kunci tersedia per 12 jam, bulanan, dan tahunan; tarif bergantung pada unit.",
		],
		link: {
			before: "Butuh syarat lengkapnya?",
			label: "Lihat Syarat Sewa Mobil Lepas Kunci",
			href: "/syarat-sewa-mobil-lepas-kunci",
		},
	},
];

function buildHeroFeatures(armada: Armada[]): FeatureItem[] {
	const lepasKunci = price(armada.map((item) => item.acf?.harga));
	const denganSopir = price(
		armada.flatMap((item) => [
			item.acf?.harga_all_in,
			item.acf?.harga_non_all_in,
		]),
	);

	return [
		{
			icon: <Key className="size-5 text-primary" />,
			tag: "Lepas Kunci",
			title: lepasKunci
				? `Mulai ${lepasKunci} / 12 Jam`
				: "Tanpa Sopir, Per 12 Jam",
		},
		{
			icon: <UserCheck className="size-5 text-primary" />,
			tag: "Dengan Sopir",
			title: denganSopir
				? `Mulai ${denganSopir} / Hari`
				: "All In & Non All In",
		},
		{
			icon: <CheckCircle className="size-5 text-primary" />,
			tag: "Pilihan Armada",
			title: "Matic & Listrik",
		},
		{
			icon: <Clock className="size-5 text-primary" />,
			tag: "Admin WhatsApp",
			title: "Chat 24 Jam",
		},
	];
}

export default async function SewaMobilMalangPage() {
	const [config, armada] = await Promise.all([
		getSiteConfig(),
		loadArmada(),
	]);
	const whatsapp = config.contact?.whatsapp ?? "";

	const serviceLd = {
		"@context": "https://schema.org",
		"@type": "Service",
		name: "Sewa Mobil Malang & Batu - Raincarnation",
		serviceType: "Sewa mobil dengan sopir dan lepas kunci",
		description,
		url: `${siteConfig.url}/sewa-mobil-malang`,
		areaServed: [
			{ "@type": "AdministrativeArea", name: "Kota Malang" },
			{ "@type": "AdministrativeArea", name: "Kota Batu" },
		],
		hasOfferCatalog: {
			"@type": "OfferCatalog",
			name: "Layanan Sewa Mobil Malang & Batu",
			itemListElement: sewaMobilPackageConfig.packages.map((item) => ({
				"@type": "Offer",
				itemOffered: { "@type": "Service", name: item.name },
			})),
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
				name: "Sewa Mobil Malang & Batu",
				item: `${siteConfig.url}/sewa-mobil-malang`,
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

			<nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-gutter pt-space-md">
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
						<Link href="/sewa-mobil" className="hover:text-primary hover:underline">
							Sewa Mobil
						</Link>
					</li>
					<li aria-hidden="true" className="shrink-0">
						<ChevronRight className="h-3.5 w-3.5" />
					</li>
					<li aria-current="page" className="truncate font-semibold text-on-surface">
						Sewa Mobil Malang & Batu
					</li>
				</ol>
			</nav>

			<SewaMobilCityHero
				badge="MELAYANI MALANG & BATU"
				titleStart="Rental Mobil Malang"
				titleHighlight="untuk Kebutuhan Perjalanan Anda"
				intro="Halaman layanan Raincarnation untuk membantu pengecekan rute, pilihan unit, dan proses pemesanan di Malang dan Batu. Detail tarif, jadwal, serta ketersediaan unit mengikuti konfirmasi resmi admin."
				whatsapp={whatsapp}
				whatsappMessage="Halo Admin Raincarnation, saya ingin tanya sewa mobil di Malang dan Batu."
				fleetAnchorId="#pilihan-armada"
				features={buildHeroFeatures(armada)}
				bottomLink={{
					before: "Butuh sewa mobil di Surabaya?",
					label: "Lihat Sewa Mobil Surabaya",
					href: "/sewa-mobil-surabaya",
				}}
			/>

			<SewaMobilCityInfo blocks={serviceBlocks} tone="low" />
			<SewaMobilFleet
				armada={sortByLowestPrice(armada).slice(0, 3)}
				whatsapp={whatsapp}
				title="Pilihan Unit Sewa Mobil Malang & Batu"
				description="Bandingkan kapasitas, bagasi, dan tarif unit untuk Lepas Kunci atau paket dengan sopir. Unit melayani kebutuhan perjalanan di Malang dan Batu; konfirmasikan ketersediaan serta titik antar melalui WhatsApp."
				showCustomCard={false}
			/>
			<SewaMobilCityInfo
				blocks={detailBlocks}
				tone="low"
				sectionHeading="Area Layanan dan Persyaratan Sewa"
			/>

			<section className="w-full bg-surface py-space-xl">
				<div className="mx-auto flex max-w-6xl flex-col gap-space-lg px-gutter">
					<div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-space-sm text-center">
						<span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-primary">
							CARA PEMESANAN
						</span>
						<h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight text-on-surface">
							Cara Memesan Sewa Mobil di Malang &amp; Batu
						</h2>
						<p className="font-body-md text-body-md leading-relaxed text-on-surface-variant">
							Sampaikan layanan, rute, tanggal, durasi, dan titik serah-terima melalui WhatsApp. Admin akan mengecek cakupan, ketersediaan unit, tarif, serta biaya pengantaran.
						</p>
					</div>

					<ol className="grid grid-cols-1 gap-space-md md:grid-cols-3">
						<li className="rounded-2xl border border-surface-container-high/60 bg-surface-container-lowest p-space-md shadow-xs">
							<span className="mb-space-xs flex size-8 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
								1
							</span>
							<h3 className="font-label-lg text-label-lg font-bold text-on-surface">
								Pilih unit dan layanan
							</h3>
							<p className="mt-1 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
								Tentukan Lepas Kunci atau paket dengan sopir, lalu sampaikan pilihan atau kebutuhan unit.
							</p>
						</li>
						<li className="rounded-2xl border border-surface-container-high/60 bg-surface-container-lowest p-space-md shadow-xs">
							<span className="mb-space-xs flex size-8 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
								2
							</span>
							<h3 className="font-label-lg text-label-lg font-bold text-on-surface">
								Kirim tanggal dan lokasi
							</h3>
							<p className="mt-1 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
								Sertakan rute, tanggal, durasi, dan titik antar atau pengambilan di garasi Batu.
							</p>
						</li>
						<li className="rounded-2xl border border-surface-container-high/60 bg-surface-container-lowest p-space-md shadow-xs">
							<span className="mb-space-xs flex size-8 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
								3
							</span>
							<h3 className="font-label-lg text-label-lg font-bold text-on-surface">
								Konfirmasi dengan admin
							</h3>
							<p className="mt-1 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
								Admin mengonfirmasi cakupan rute, ketersediaan unit, tarif, dan biaya pengantaran sebelum pemesanan dilanjutkan.
							</p>
						</li>
					</ol>

					{whatsapp && (
						<div className="flex justify-center">
							<a
								href={buildWhatsAppUrl(
									whatsapp,
									"Halo Admin Raincarnation, saya ingin memesan sewa mobil di Malang dan Batu.",
								)}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-space-md py-3 font-label-md text-label-md font-bold text-on-primary shadow-sm transition-all hover:bg-primary/90 active:scale-[0.98] sm:w-auto"
							>
								<MessageSquareText size={18} aria-hidden="true" />
								Tanya Admin via WhatsApp
							</a>
						</div>
					)}
				</div>
			</section>

			<SewaMobilFaq
				items={buildFaqs(armada)}
				heading="Pertanyaan Seputar Sewa Mobil Malang & Batu"
				intro="Cek ringkasan tarif, paket, persyaratan, dan area pengantaran."
				tone="base"
			/>
		</main>
	);
}