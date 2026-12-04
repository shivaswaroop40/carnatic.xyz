import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LyricsSyncPlayer } from "@/components/compositions/LyricsSyncPlayer";
import { Swaras } from "@/components/ragas/Swaras";
import { Page, PageHeader } from "@/components/site/Page";
import { getCompositionBySlugFromDb } from "@/lib/data-server";
import { realLyrics } from "@/lib/lyrics";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
	const { slug } = await params;
	const data = await getCompositionBySlugFromDb(slug);
	if (!data) return { title: "Composition not found - carnatic.xyz" };
	const { composition, raga, composer } = data;
	const parts = [raga && `raga ${raga.name}`, composition.tala && `${composition.tala} tala`, composer && `by ${composer.name}`];
	return {
		title: `${composition.title} - carnatic.xyz`,
		description: `${composition.title}: ${parts.filter(Boolean).join(", ")}.`,
	};
}

/** Section headers inside stored lyrics: Pallavi, Anupallavi, Charanam 2, and so on. */
const SECTION_HEADER = /^((?:Anupallavi |Charanam )?Madhyamakala Sahityam|Pallavi|Anupallavi|Charanam\s*\d*|Charanaṃ\s*\d*|caraNam\s*\d*|Chittaswaram|Madhyamakala\s*\w*|Svara Sahityam|Chorus|Refrain)\s*:?\s*$/i;

function sections(text: string): { title: string | null; content: string }[] {
	const out: { title: string | null; content: string }[] = [];
	let title: string | null = null;
	let lines: string[] = [];
	const flush = () => {
		const content = lines.join("\n").trim();
		if (content) out.push({ title, content });
		lines = [];
	};
	for (const line of text.split("\n")) {
		const match = line.trim().match(SECTION_HEADER);
		if (match) {
			flush();
			title = match[1].trim();
		} else {
			lines.push(line);
		}
	}
	flush();
	return out;
}

function Lyrics({ heading, text, lang }: { heading: string; text: string; lang?: string }) {
	return (
		<section className="mb-10">
			<h2 className="font-heading mb-4 text-2xl font-semibold text-foreground">{heading}</h2>
			<div className="space-y-6 border-l-2 border-border pl-5">
				{sections(text).map((sec, i) => (
					<div key={i}>
						{sec.title && (
							<p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{sec.title}</p>
						)}
						<p lang={lang} className="whitespace-pre-line text-[17px] leading-relaxed text-foreground">
							{sec.content}
						</p>
					</div>
				))}
			</div>
		</section>
	);
}

function renditions(raw: string | null): { url: string; label: string }[] {
	if (!raw) return [];
	try {
		const parsed: unknown = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.flatMap((item) => {
			if (!item || typeof item !== "object") return [];
			const { url, label } = item as { url?: unknown; label?: unknown };
			if (typeof url !== "string" || !/^https?:\/\//.test(url)) return [];
			return [{ url, label: typeof label === "string" && label ? label : url.includes("youtu") ? "YouTube" : "Listen" }];
		});
	} catch {
		return [];
	}
}

const SCRIPT_LANG: Record<string, string> = { telugu: "te", sanskrit: "sa", tamil: "ta", kannada: "kn", malayalam: "ml", hindi: "hi" };

function capitalise(s: string): string {
	return s ? s[0].toUpperCase() + s.slice(1) : s;
}

export default async function CompositionPage({ params }: { params: Params }) {
	const { slug } = await params;
	const data = await getCompositionBySlugFromDb(slug);
	if (!data) notFound();
	const { composition: c, raga, composer } = data;

	const original = realLyrics(c.lyricsOriginal);
	const transliterated = realLyrics(c.lyricsTransliterated);
	const translated = realLyrics(c.lyricsTranslated);
	const meaning = realLyrics(c.meaning);
	const notation = realLyrics(c.notation);
	const hasLyrics = !!(original || transliterated || translated);
	const source = c.lyricsSource && /^https?:\/\//.test(c.lyricsSource) ? c.lyricsSource : null;
	const links = renditions(c.renditionUrls);
	const search = `https://www.youtube.com/results?search_query=${encodeURIComponent(
		[c.title, raga?.name, composer?.name].filter(Boolean).join(" "),
	)}`;

	const facts: { label: string; value: React.ReactNode }[] = [];
	if (raga) {
		facts.push({
			label: "Raga",
			value: (
				<Link href={`/ragas/${raga.slug}`} className="text-primary hover:underline">
					{raga.name}
				</Link>
			),
		});
	}
	if (c.tala) facts.push({ label: "Tala", value: c.tala });
	if (composer) {
		facts.push({
			label: "Composer",
			value: (
				<Link href={`/composers/${composer.slug}`} className="text-primary hover:underline">
					{composer.name}
				</Link>
			),
		});
	}
	if (c.language) facts.push({ label: "Language", value: capitalise(c.language) });
	if (c.type) facts.push({ label: "Form", value: capitalise(c.type) });

	return (
		<Page>
			<PageHeader title={c.title} back={{ href: "/compositions", label: "Compositions" }} />

			<dl className="mb-12 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-border py-5 sm:flex sm:flex-wrap sm:gap-x-14">
				{facts.map((f) => (
					<div key={f.label}>
						<dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{f.label}</dt>
						<dd className="mt-1 text-lg text-foreground">{f.value}</dd>
					</div>
				))}
			</dl>

			<div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
				<div>
					{transliterated && <Lyrics heading="Lyrics" text={transliterated} />}
					{original && (
						<Lyrics
							heading={transliterated ? `In ${capitalise(c.language)} script` : "Lyrics"}
							text={original}
							lang={SCRIPT_LANG[c.language]}
						/>
					)}
					{translated && <Lyrics heading="Translation" text={translated} />}
					{hasLyrics && source && (
						<p className="-mt-4 mb-10 text-sm text-muted-foreground">
							Text as given on{" "}
							<a href={source} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
								{new URL(source).hostname.replace(/^www\./, "")} ↗
							</a>
							. See <Link href="/credits" className="text-primary hover:underline">credits</Link>.
						</p>
					)}
					{meaning && (
						<section className="mb-10">
							<h2 className="font-heading mb-4 text-2xl font-semibold text-foreground">Meaning</h2>
							<p className="whitespace-pre-line leading-relaxed text-foreground">{meaning}</p>
						</section>
					)}
					{notation && (
						<section className="mb-10">
							<h2 className="font-heading mb-4 text-2xl font-semibold text-foreground">Notation</h2>
							<pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-border bg-card p-5 font-mono text-sm leading-relaxed">
								{notation}
							</pre>
						</section>
					)}
					{!hasLyrics && (
						<section className="rounded-2xl border border-dashed border-border p-6">
							<h2 className="font-heading text-xl font-semibold text-foreground">Lyrics not added yet</h2>
							<p className="mt-2 text-muted-foreground">
								This page has the raga, tala and composer, and the text is still to come.{" "}
								<Link href="/contribute" className="text-primary hover:underline">
									Help add it
								</Link>
								.
							</p>
						</section>
					)}
					{c.audioUrl && (
						<section className="mt-10">
							<LyricsSyncPlayer
								audioUrl={c.audioUrl}
								lyrics={transliterated.split("\n").map((text, i) => ({ time: i * 5, text: text.trim() }))}
							/>
						</section>
					)}
				</div>

				<aside className="space-y-10">
					{raga && (
						<section>
							<h2 className="font-heading mb-3 text-xl font-semibold text-foreground">The raga</h2>
							<div className="rounded-2xl border border-border bg-card p-5">
								<Link href={`/ragas/${raga.slug}`} className="font-heading text-2xl font-semibold text-foreground hover:text-primary">
									{raga.name}
								</Link>
								<p className="mt-3 flex items-baseline gap-3 font-mono text-[15px] text-foreground">
									<span className="font-sans text-xs text-muted-foreground" aria-hidden>↑</span>
									<Swaras text={raga.arohanam} direction="up" />
								</p>
								<p className="mt-1.5 flex items-baseline gap-3 font-mono text-[15px] text-foreground">
									<span className="font-sans text-xs text-muted-foreground" aria-hidden>↓</span>
									<Swaras text={raga.avarohanam} direction="down" />
								</p>
								<Link href={`/ragas/${raga.slug}`} className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
									Hear the scale →
								</Link>
							</div>
						</section>
					)}
					<section>
						<h2 className="font-heading mb-3 text-xl font-semibold text-foreground">Listen</h2>
						<ul className="space-y-2">
							{links.map((r) => (
								<li key={r.url}>
									<a href={r.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
										{r.label} ↗
									</a>
								</li>
							))}
							<li>
								<a href={search} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
									Find renditions on YouTube ↗
								</a>
							</li>
						</ul>
					</section>
				</aside>
			</div>
		</Page>
	);
}
