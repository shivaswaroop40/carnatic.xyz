import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageHeader } from "@/components/site/Page";
import { getComposerProfilesFromDb } from "@/lib/data-server";

export const metadata: Metadata = {
	title: "Composers - carnatic.xyz",
	description: "Composers of Carnatic music, with their period, language and compositions.",
};

function hasPeriod(period: string | null): period is string {
	return !!period && period !== "—";
}

export default async function ComposersPage() {
	// Only composers with at least one composition here: a name with nothing under it is a dead end.
	const composers = (await getComposerProfilesFromDb())
		.filter((c) => c.works > 0)
		.sort((a, b) => b.works - a.works || a.name.localeCompare(b.name));

	return (
		<Page>
			<PageHeader title="Composers" lede="The composers whose work is on this site so far." />
			{composers.length === 0 ? (
				<p className="border-y border-border py-12 text-center text-muted-foreground">No composers to show yet.</p>
			) : (
				<ul className="border-t border-border">
					{composers.map((c) => (
						<li key={c.id} className="border-b border-border">
							<Link
								href={`/composers/${c.slug}`}
								className="grid gap-x-6 gap-y-1 py-5 transition-colors hover:bg-muted/50 sm:grid-cols-[minmax(0,18rem)_minmax(0,1fr)_auto] sm:items-baseline sm:px-3"
							>
								<div>
									<h2 className="font-heading text-2xl font-semibold leading-snug text-foreground">{c.name}</h2>
									<p className="mt-0.5 text-sm text-muted-foreground">
										{[hasPeriod(c.period) ? c.period : null, c.language && c.language !== "Various" ? c.language : null]
											.filter(Boolean)
											.join(" · ")}
									</p>
								</div>
								<p className="text-[15px] text-muted-foreground">{c.biography}</p>
								<p className="text-sm font-medium text-foreground sm:text-right">
									{c.works} {c.works === 1 ? "composition" : "compositions"}
								</p>
							</Link>
						</li>
					))}
				</ul>
			)}
		</Page>
	);
}
