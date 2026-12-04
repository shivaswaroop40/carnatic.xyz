import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Page, PageHeader } from "@/components/site/Page";
import { getComposerBySlugFromDb } from "@/lib/data-server";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
	const { slug } = await params;
	const data = await getComposerBySlugFromDb(slug);
	if (!data) return { title: "Composer not found - carnatic.xyz" };
	return {
		title: `${data.composer.name} - carnatic.xyz`,
		description: data.composer.biography ?? undefined,
	};
}

export default async function ComposerPage({ params }: { params: Params }) {
	const { slug } = await params;
	const data = await getComposerBySlugFromDb(slug);
	if (!data) notFound();
	const { composer, works } = data;
	const facts = [
		composer.period && composer.period !== "—" ? composer.period : null,
		composer.birthPlace,
		composer.language && composer.language !== "Various" ? composer.language : null,
	].filter(Boolean);

	return (
		<Page>
			<PageHeader
				title={composer.name}
				back={{ href: "/composers", label: "Composers" }}
				lede={facts.length > 0 ? facts.join(" · ") : undefined}
			/>
			{composer.biography && (
				<p className="mb-4 max-w-2xl text-lg leading-relaxed text-foreground">{composer.biography}</p>
			)}
			{composer.notableWorks && (
				<p className="max-w-2xl text-muted-foreground">
					<span className="font-medium text-foreground">Notable works: </span>
					{composer.notableWorks}
				</p>
			)}

			<h2 className="font-heading mb-3 mt-12 text-2xl font-semibold text-foreground">
				Compositions{works.length > 0 ? ` (${works.length})` : ""}
			</h2>
			{works.length === 0 ? (
				<p className="text-muted-foreground">None here yet.</p>
			) : (
				<ul className="border-t border-border">
					{works.map((w) => (
						<li
							key={w.id}
							className="grid gap-x-6 gap-y-0.5 border-b border-border py-3.5 sm:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)_minmax(0,1fr)] sm:items-baseline sm:px-3"
						>
							<Link href={`/compositions/${w.slug}`} className="font-heading text-lg font-semibold text-foreground hover:text-primary hover:underline">
								{w.title}
							</Link>
							<span className="text-[15px]">
								{w.ragaSlug && w.ragaName ? (
									<Link href={`/ragas/${w.ragaSlug}`} className="text-primary hover:underline">
										{w.ragaName}
									</Link>
								) : null}
							</span>
							<span className="text-[15px] text-muted-foreground">{w.tala}</span>
						</li>
					))}
				</ul>
			)}
		</Page>
	);
}
