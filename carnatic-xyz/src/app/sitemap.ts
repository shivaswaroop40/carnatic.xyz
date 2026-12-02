import type { MetadataRoute } from "next";
import { getAllSlugsFromDb } from "@/lib/data-server";

const BASE = "https://carnatic.xyz";
const STATIC_PATHS = [
	"", "/ragas", "/compositions", "/composers", "/learn", "/learn/questions",
	"/learn/tools/metronome", "/learn/tools/tanpura", "/community", "/credits",
	"/contribute", "/contact",
];

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const slugs = await getAllSlugsFromDb();
	return [
		...STATIC_PATHS.map((p) => ({ url: `${BASE}${p}` })),
		...slugs.ragas.map((s) => ({ url: `${BASE}/ragas/${s}` })),
		...slugs.compositions.map((s) => ({ url: `${BASE}/compositions/${s}` })),
		...slugs.composers.map((s) => ({ url: `${BASE}/composers/${s}` })),
	];
}
