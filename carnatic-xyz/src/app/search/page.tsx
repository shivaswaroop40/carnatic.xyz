import type { Metadata } from "next";
import { HomeSearch } from "@/components/HomeSearch";
import { Page, PageHeader } from "@/components/site/Page";

export const metadata: Metadata = { title: "Search - carnatic.xyz" };

export default function SearchPage() {
	return (
		<Page>
			<PageHeader title="Search" lede="Look up a raga, a composition or a composer by name." />
			<HomeSearch />
		</Page>
	);
}
