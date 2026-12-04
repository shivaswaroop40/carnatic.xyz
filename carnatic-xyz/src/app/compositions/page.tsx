import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/site/Page";
import { getCompositionIndexFromDb } from "@/lib/data-server";
import { CompositionsClient } from "./CompositionsClient";

export const metadata: Metadata = {
	title: "Compositions - carnatic.xyz",
	description: "Carnatic compositions with their raga, tala and composer.",
};

export default async function CompositionsPage() {
	const compositions = await getCompositionIndexFromDb();
	return (
		<Page>
			<PageHeader title="Compositions" lede="Kritis and other compositions, with the raga, tala and composer of each." />
			<CompositionsClient compositions={compositions} />
		</Page>
	);
}
