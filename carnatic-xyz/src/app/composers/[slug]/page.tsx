import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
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
		composer.language,
	].filter(Boolean);

	return (
		<div className="container mx-auto max-w-3xl px-4 py-8">
			<Link href="/composers" className="text-sm text-muted-foreground hover:text-foreground">
				← All composers
			</Link>
			<h1 className="font-heading mt-4 text-3xl font-bold text-foreground">{composer.name}</h1>
			{facts.length > 0 && (
				<div className="mt-3 flex flex-wrap gap-2">
					{facts.map((f) => (
						<Badge key={f} variant="outline">{f}</Badge>
					))}
				</div>
			)}
			{composer.biography && (
				<p className="mt-6 leading-relaxed text-foreground">{composer.biography}</p>
			)}
			{composer.notableWorks && (
				<p className="mt-4 text-muted-foreground">
					<span className="font-medium text-foreground">Notable works: </span>
					{composer.notableWorks}
				</p>
			)}

			<h2 className="font-heading mt-10 mb-4 text-xl font-semibold text-foreground">
				Compositions
			</h2>
			{works.length === 0 ? (
				<p className="text-muted-foreground">No compositions by {composer.name} here yet.</p>
			) : (
				<ul className="divide-y divide-border rounded-xl border border-border">
					{works.map((w) => (
						<li key={w.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
							<Link href={`/compositions/${w.slug}`} className="font-medium text-foreground hover:text-primary">
								{w.title}
							</Link>
							<span className="text-sm text-muted-foreground">
								{w.ragaSlug && w.ragaName ? (
									<Link href={`/ragas/${w.ragaSlug}`} className="hover:text-foreground">{w.ragaName}</Link>
								) : null}
								{w.ragaName && w.tala ? " · " : ""}
								{w.tala}
							</span>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
