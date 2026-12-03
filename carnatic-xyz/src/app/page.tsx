import Link from "next/link";
import { HomeSearch } from "@/components/HomeSearch";
import { getCountsFromDb } from "@/lib/data-server";

const TRIES = [
	{ href: "/ragas/kalyani", label: "Kalyani" },
	{ href: "/ragas/mohanam", label: "Mohanam" },
	{ href: "/ragas/hanumatodi", label: "Todi" },
	{ href: "/composers/thyagaraja", label: "Thyagaraja" },
];

export default async function Home() {
	const counts = await getCountsFromDb();
	const collections = [
		{
			href: "/ragas",
			count: counts.ragas,
			title: "Ragas",
			text: "Scales you can hear, with the kritis set in each.",
			link: "Browse ragas",
		},
		{
			href: "/compositions",
			count: counts.compositions,
			title: "Compositions",
			text: "Lyrics, transliteration and meaning, section by section.",
			link: "Browse compositions",
		},
		{
			href: "/composers",
			count: counts.composers,
			title: "Composers",
			text: "From Purandara Dasa to the present.",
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

			<section className="mb-20 grid items-center gap-6 rounded-2xl border border-border bg-card p-7 sm:grid-cols-[1fr_auto]">
				<div>
					<p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						Hear a scale
					</p>
					<h2 className="font-heading mt-1.5 text-3xl font-semibold text-foreground">Kalyani</h2>
					<p className="mt-1 text-muted-foreground">
						The 65th melakarta, played on a synthesised violin with its gamakas.
					</p>
				</div>
				<Link href="/ragas/kalyani" className="font-medium text-primary hover:underline">
					Open Kalyani →
				</Link>
			</section>
		</div>
	);
}
