import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getComposerProfilesFromDb } from "@/lib/data-server";

export const metadata: Metadata = {
	title: "Composers - carnatic.xyz",
	description: "Composers of Carnatic music, with their period, language and compositions.",
};

function hasPeriod(period: string | null): period is string {
	return !!period && period !== "—";
}

export default async function ComposersPage() {
	const composers = await getComposerProfilesFromDb();

	return (
		<div className="container mx-auto px-4 py-8">
			<h1 className="font-heading mb-6 text-3xl font-bold text-foreground">Composers</h1>
			{composers.length === 0 ? (
				<p className="py-12 text-center text-muted-foreground">No composers to show yet.</p>
			) : (
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{composers.map((c) => (
						<Link key={c.id} href={`/composers/${c.slug}`}>
							<Card className="h-full cursor-pointer rounded-xl border-border transition-all hover:border-accent hover:shadow-lg">
								<CardHeader>
									<h2 className="font-heading text-xl font-semibold text-foreground">{c.name}</h2>
									{hasPeriod(c.period) && (
										<p className="text-sm text-muted-foreground">{c.period}</p>
									)}
								</CardHeader>
								<CardContent>
									{c.biography && (
										<p className="line-clamp-2 text-sm text-muted-foreground">{c.biography}</p>
									)}
									<div className="mt-3 flex flex-wrap gap-2">
										{c.language && (
											<Badge variant="outline" className="text-xs">{c.language}</Badge>
										)}
										{c.works > 0 && (
											<Badge variant="secondary" className="text-xs">
												{c.works} {c.works === 1 ? "composition" : "compositions"}
											</Badge>
										)}
									</div>
								</CardContent>
							</Card>
						</Link>
					))}
				</div>
			)}
		</div>
	);
}
