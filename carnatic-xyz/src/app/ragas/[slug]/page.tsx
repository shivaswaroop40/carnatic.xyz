import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { RagaComments } from "@/components/ragas/RagaComments";
import { ScalePlayer } from "@/components/ragas/ScalePlayer";
import { getRagaBySlugFromDb } from "@/lib/data-server";
import { RAGA_ALIASES } from "@/lib/gamaka/rules";
import { melakartaNumber } from "@/lib/gamaka/scale";
import { chakraOf, ragaStructure } from "@/lib/raga-structure";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
	const { slug } = await params;
	const data = await getRagaBySlugFromDb(slug);
	if (!data) return { title: "Raga not found - carnatic.xyz" };
	return {
		title: `${data.raga.name} - carnatic.xyz`,
		description: `${data.raga.name}: arohanam ${data.raga.arohanam}, avarohanam ${data.raga.avarohanam}, and the compositions set in it.`,
	};
}

export default async function RagaPage({ params }: { params: Params }) {
	const { slug } = await params;
	// A melakarta that also has a page under its everyday name lives there.
	const everyday = Object.keys(RAGA_ALIASES).find((alias) => RAGA_ALIASES[alias] === slug);
	if (everyday && (await getRagaBySlugFromDb(everyday))) redirect(`/ragas/${everyday}`);
	const data = await getRagaBySlugFromDb(slug);
	if (!data) notFound();
	const { raga, works, janyas } = data;
	const alias = RAGA_ALIASES[raga.slug] !== undefined;
	const parent = alias ? null : data.parent;
	const number = alias || raga.type === "melakarta" ? melakartaNumber(raga.arohanam) : null;
	const mela = number ? `Melakarta ${number}` : "Melakarta";
	const kind = alias
		? `${mela}, formally ${raga.melakarta}`
		: raga.type === "melakarta"
			? mela
			: parent
				? `Janya of ${parent.name}`
				: "Janya";
	const facts = [kind, raga.prahar, raga.rasa].filter(Boolean);
	// Seeded descriptions only repeat the heading ("Janya of X.", "Melakarta 44. Bhavapriya.").
	const about =
		raga.description && !/^(Janya of|Melakarta \d+\.|The \d+\w+ melakarta)/.test(raga.description)
			? raga.description
			: null;
	let phrases: string[] = [];
	try {
		const parsed: unknown = raga.characteristicPhrases ? JSON.parse(raga.characteristicPhrases) : [];
		if (Array.isArray(parsed)) phrases = parsed.filter((p): p is string => typeof p === "string" && p.length > 0);
	} catch {
		phrases = [];
	}

	const structure = ragaStructure(raga.arohanam, raga.avarohanam);
	const chakra = number ? chakraOf(number) : null;
	const shape = structure
		? [
				structure.jati ? `${structure.jati} (${structure.counts})` : structure.counts,
				structure.vakra === "both"
					? "vakra both ways"
					: structure.vakra
						? `vakra in the ${structure.vakra}`
						: null,
			]
				.filter(Boolean)
				.join(", ")
		: null;
	const hasAside = !!about || !!parent || janyas.length > 0 || phrases.length > 0 || !!structure;

	return (
		<div className="container pb-20 pt-10 sm:pt-12">
			<Link href="/ragas" className="text-sm text-muted-foreground hover:text-foreground">
				← Ragas
			</Link>
			<header className="mt-3">
				<h1 className="font-heading text-4xl font-bold leading-tight text-foreground sm:text-6xl">
					{raga.name}
				</h1>
				<p className="mt-2 text-muted-foreground">{facts.join(" · ")}</p>
			</header>

			<section className="my-8">
				<ScalePlayer slug={raga.slug} arohanam={raga.arohanam} avarohanam={raga.avarohanam} />
			</section>

			<div className={`grid gap-12 ${hasAside ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" : "max-w-3xl"}`}>
				<section>
					<h2 className="font-heading mb-3 text-2xl font-semibold text-foreground">
						Compositions in {raga.name}
					</h2>
					{works.length === 0 ? (
						<p className="text-muted-foreground">None here yet.</p>
					) : (
						<ul className="divide-y divide-border border-y border-border">
							{works.map((w) => (
								<li key={w.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
									<Link href={`/compositions/${w.slug}`} className="text-primary hover:underline">
										{w.title}
									</Link>
									<span className="text-sm text-muted-foreground">
										{w.composerSlug && w.composerName ? (
											<Link href={`/composers/${w.composerSlug}`} className="hover:text-foreground">
												{w.composerName}
											</Link>
										) : null}
										{w.composerName && w.tala ? " · " : ""}
										{w.tala}
									</span>
								</li>
							))}
						</ul>
					)}
				</section>

				{hasAside && (
				<aside>
					<h2 className="font-heading mb-3 text-2xl font-semibold text-foreground">About</h2>
					{about && <p className="mb-4 text-muted-foreground">{about}</p>}
					<dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 text-[15px]">
						{shape && (
							<>
								<dt className="text-muted-foreground">Scale</dt>
								<dd>{shape}</dd>
							</>
						)}
						{chakra && (
							<>
								<dt className="text-muted-foreground">Chakra</dt>
								<dd>
									{chakra.name}, the {ordinal(chakra.index)} of twelve
								</dd>
							</>
						)}
						{structure && (
							<>
								<dt className="text-muted-foreground">Swaras</dt>
								<dd>
									<ul className="space-y-0.5">
										{structure.swaras
											.filter((sw) => sw.name !== "S" && sw.name !== "P")
											.map((sw) => (
												<li key={sw.name}>{sw.full}</li>
											))}
									</ul>
								</dd>
							</>
						)}
						{parent && (
							<>
								<dt className="text-muted-foreground">Parent</dt>
								<dd>
									<Link href={`/ragas/${parent.slug}`} className="text-primary hover:underline">
										{parent.name}
									</Link>
								</dd>
							</>
						)}
						{janyas.length > 0 && (
							<>
								<dt className="text-muted-foreground">Janyas</dt>
								<dd className="flex flex-wrap gap-x-2 gap-y-1">
									{janyas.map((j) => (
										<Link key={j.slug} href={`/ragas/${j.slug}`} className="text-primary hover:underline">
											{j.name}
										</Link>
									))}
								</dd>
							</>
						)}
					</dl>
					{phrases.length > 0 && (
						<div className="mt-6">
							<h3 className="font-heading mb-2 text-lg font-semibold text-foreground">
								Characteristic phrases
							</h3>
							<ul className="list-inside list-disc space-y-1 font-mono text-sm">
								{phrases.map((p) => (
									<li key={p}>{p}</li>
								))}
							</ul>
						</div>
					)}
				</aside>
				)}
			</div>

			<section className="mt-14 max-w-2xl">
				<RagaComments slug={raga.slug} />
			</section>
		</div>
	);
}

function ordinal(n: number): string {
	const words = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"];
	return words[n] ?? String(n);
}
