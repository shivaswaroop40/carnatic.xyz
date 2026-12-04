import Link from "next/link";
import { HomeSearch } from "@/components/HomeSearch";
import { ScalePlayer } from "@/components/ragas/ScalePlayer";
import { getCountsFromDb, getRagaBySlugFromDb } from "@/lib/data-server";

const TRIES = [
	{ href: "/ragas/kalyani", label: "Kalyani" },
	{ href: "/ragas/mohanam", label: "Mohanam" },
	{ href: "/ragas/todi", label: "Todi" },
	{ href: "/composers/thyagaraja", label: "Thyagaraja" },
];

export default async function Home() {
	const [counts, featured] = await Promise.all([getCountsFromDb(), getRagaBySlugFromDb("kalyani")]);
	const collections = [
		{
			href: "/ragas",
			count: counts.ragas,
			title: "Ragas",
			text: "Scales you can play, with the kritis set in each.",
			link: "Browse ragas",
		},
		{
			href: "/compositions",
			count: counts.compositions,
			title: "Compositions",
			text: "Each with its raga, tala and composer.",
			link: "Browse compositions",
		},
		{
			href: "/composers",
			count: counts.composers,
			title: "Composers",
			text: "The composers behind them.",
			link: "Browse composers",
		},
	];

	return (
		<div className="container">
			<section className="pb-10 pt-16 sm:pt-20">
				<h1 className="font-heading mb-7 max-w-[16ch] text-4xl font-bold leading-[1.1] text-foreground sm:text-5xl">
					Find a raga, a kriti or a composer.
				</h1>
				<HomeSearch />
				<p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
					<span>Try:</span>
					{TRIES.map((t) => (
						<Link key={t.href} href={t.href} className="text-primary hover:underline">
							{t.label}
						</Link>
					))}
				</p>
			</section>

			<section className="my-10 grid border-y border-border sm:grid-cols-3">
				{collections.map((c, i) => (
					<div
						key={c.href}
						className={`py-7 sm:pr-6 ${i > 0 ? "border-t border-border sm:border-l sm:border-t-0 sm:pl-6" : ""}`}
					>
						{c.count > 0 && (
							<span className="font-heading block text-4xl font-semibold text-foreground">{c.count}</span>
						)}
						<h2 className="font-heading mt-1 text-xl font-semibold text-foreground">{c.title}</h2>
						<p className="mb-3 mt-2 text-[15px] text-muted-foreground">{c.text}</p>
						<Link href={c.href} className="font-medium text-primary hover:underline">
							{c.link} →
						</Link>
					</div>
				))}
			</section>

			{featured && (
				<section className="mb-20">
					<div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
						<h2 className="font-heading text-3xl font-semibold text-foreground">
							Hear a raga: {featured.raga.name}
						</h2>
						<Link href={`/ragas/${featured.raga.slug}`} className="font-medium text-primary hover:underline">
							More about {featured.raga.name} →
						</Link>
					</div>
					<p className="mb-5 max-w-2xl text-muted-foreground">
						Every raga here can be played, ascending and descending, on a synthesised violin: with
						gamakas, or as plain notes.
					</p>
					<ScalePlayer
						slug={featured.raga.slug}
						arohanam={featured.raga.arohanam}
						avarohanam={featured.raga.avarohanam}
					/>
				</section>
			)}
		</div>
	);
}
