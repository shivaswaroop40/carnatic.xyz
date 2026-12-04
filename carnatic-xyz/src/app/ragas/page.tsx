import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/site/Page";
import { getRagaIndexFromDb } from "@/lib/data-server";
import { RAGA_ALIASES } from "@/lib/gamaka/rules";
import { melakartaNumber } from "@/lib/gamaka/scale";
import { RagasClient, type RagaRow } from "./RagasClient";

export const metadata: Metadata = {
	title: "Ragas - carnatic.xyz",
	description: "Carnatic ragas with their arohanam and avarohanam: the 72 melakartas and their janyas.",
};

export default async function RagasPage() {
	const all = await getRagaIndexFromDb();
	// A melakarta that also has a row under its everyday name (Kalyani for Mechakalyani)
	// is listed once, under the everyday name.
	const slugs = new Set(all.map((r) => r.slug));
	const formalWithAlias = new Set(
		Object.entries(RAGA_ALIASES)
			.filter(([alias]) => slugs.has(alias))
			.map(([, formal]) => formal),
	);
	const rows: RagaRow[] = all
		.filter((r) => !formalWithAlias.has(r.slug))
		.map((r) => {
			const number = melakartaNumber(r.arohanam);
			const alias = RAGA_ALIASES[r.slug] !== undefined;
			const isMela = r.type === "melakarta" || alias;
			return {
				id: r.id,
				name: r.name,
				slug: r.slug,
				arohanam: r.arohanam,
				avarohanam: r.avarohanam,
				works: r.works,
				isMela,
				number: isMela ? number : null,
				parent: isMela ? (alias ? r.melakarta : null) : r.melakarta,
			};
		});

	return (
		<Page>
			<PageHeader
				title="Ragas"
				lede="The 72 melakartas and the janyas derived from them, each with its ascending and descending scale."
			/>
			<RagasClient ragas={rows} />
		</Page>
	);
}
