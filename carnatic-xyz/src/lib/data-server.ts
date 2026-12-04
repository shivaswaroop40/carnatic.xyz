/**
 * Server-only data access for pages. Use in Server Components to read from D1
 * without going through API routes (avoids API 500s and CPU limits on first paint).
 * Do not import from client components.
 */
import { cookies } from "next/headers";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { eq, ne, desc, asc, like, or, and, count, countDistinct } from "drizzle-orm";
import { RAGA_ALIASES } from "@/lib/gamaka/rules";
import { ragas, composers, compositions } from "../../drizzle/schema";
import { getDb } from "@/lib/db";

const DEFAULT_PAGE_SIZE = 25;
const MAX_LIMIT = 100;

/** Ensure request is dynamic and get env; returns null if context/DB unavailable. */
async function getEnv(): Promise<{ DB: D1Database } | null> {
	try {
		await cookies(); // Dynamic API first so Next/OpenNext treat route as dynamic
		const { env } = getCloudflareContext();
		if (!env?.DB) return null;
		return env as { DB: D1Database };
	} catch {
		return null;
	}
}

function emptyRagas() {
	return {
		ragas: [],
		pagination: { total: 0, limit: DEFAULT_PAGE_SIZE, offset: 0, hasMore: false },
	};
}

export async function getRagasFromDb(params?: {
	type?: string;
	sort?: string;
	q?: string;
	limit?: number;
	offset?: number;
}) {
	const env = await getEnv();
	if (!env) return emptyRagas();
	const db = getDb(env.DB);
	const type = params?.type;
	const sortBy = params?.sort || "name";
	const search = params?.q;
	const limit = Math.min(
		Math.max(params?.limit ?? DEFAULT_PAGE_SIZE, 1),
		MAX_LIMIT,
	);
	const offset = Math.max(params?.offset ?? 0, 0);

	const conditions = [];
	if (type) conditions.push(eq(ragas.type, type));
	if (search?.trim()) {
		conditions.push(
			or(
				like(ragas.name, `%${search.trim()}%`),
				like(ragas.description, `%${search.trim()}%`),
			)!,
		);
	}
	const whereClause =
		conditions.length > 0 ? and(...conditions) : undefined;
	const orderBy =
		sortBy === "popular"
			? desc(ragas.totalRatings)
			: asc(ragas.name);

	try {
		const [result, countResult] = await Promise.all([
			db
				.select()
				.from(ragas)
				.where(whereClause)
				.orderBy(orderBy)
				.limit(limit)
				.offset(offset),
			db
				.select({ value: count(ragas.id) })
				.from(ragas)
				.where(whereClause),
		]);
		const total = countResult[0]?.value ?? 0;
		return {
			ragas: result,
			pagination: {
				total,
				limit,
				offset,
				hasMore: offset + result.length < total,
			},
		};
	} catch (err) {
		console.error("[getRagasFromDb]", err);
		return emptyRagas();
	}
}

function emptyComposers() {
	return {
		composers: [],
		pagination: { total: 0, limit: 500, offset: 0, hasMore: false },
	};
}

export async function getComposersFromDb(params?: { limit?: number; offset?: number }) {
	const env = await getEnv();
	if (!env) return emptyComposers();
	const db = getDb(env.DB);
	const limit = Math.min(
		Math.max(params?.limit ?? 500, 1),
		MAX_LIMIT,
	);
	const offset = Math.max(params?.offset ?? 0, 0);

	try {
		const [list, countResult] = await Promise.all([
			db
				.select()
				.from(composers)
				.orderBy(asc(composers.name))
				.limit(limit)
				.offset(offset),
			db.select({ value: count(composers.id) }).from(composers),
		]);
		const total = countResult[0]?.value ?? 0;
		return {
			composers: list.map((c) => ({ id: c.id, name: c.name, slug: c.slug })),
			pagination: {
				total,
				limit,
				offset,
				hasMore: offset + list.length < total,
			},
		};
	} catch (err) {
		console.error("[getComposersFromDb]", err);
		return emptyComposers();
	}
}

function emptyCompositions() {
	return {
		compositions: [],
		pagination: { total: 0, limit: DEFAULT_PAGE_SIZE, offset: 0, hasMore: false },
	};
}

export async function getCompositionsFromDb(params?: {
	ragaId?: number;
	composerId?: number;
	type?: string;
	language?: string;
	difficulty?: string;
	sort?: string;
	q?: string;
	limit?: number;
	offset?: number;
}) {
	const env = await getEnv();
	if (!env) return emptyCompositions();
	const db = getDb(env.DB);
	const sort = params?.sort || "views";
	const limit = Math.min(
		Math.max(params?.limit ?? DEFAULT_PAGE_SIZE, 1),
		MAX_LIMIT,
	);
	const offset = Math.max(params?.offset ?? 0, 0);

	const conditions = [];
	if (params?.ragaId != null)
		conditions.push(eq(compositions.ragaId, params.ragaId));
	if (params?.composerId != null)
		conditions.push(eq(compositions.composerId, params.composerId));
	if (params?.type) conditions.push(eq(compositions.type, params.type));
	if (params?.language)
		conditions.push(eq(compositions.language, params.language));
	if (params?.difficulty)
		conditions.push(eq(compositions.difficulty, params.difficulty));
	if (params?.q?.trim()) {
		conditions.push(
			or(
				like(compositions.title, `%${params.q.trim()}%`),
				like(compositions.lyricsTransliterated, `%${params.q.trim()}%`),
			)!,
		);
	}
	const whereClause =
		conditions.length > 0 ? and(...conditions) : undefined;
	const orderBy =
		sort === "title"
			? asc(compositions.title)
			: sort === "views"
				? desc(compositions.views)
				: desc(compositions.createdAt);

	try {
		const [result, countResult] = await Promise.all([
			db
				.select()
				.from(compositions)
				.where(whereClause)
				.orderBy(orderBy)
				.limit(limit)
				.offset(offset),
			db
				.select({ value: count(compositions.id) })
				.from(compositions)
				.where(whereClause),
		]);
		const total = countResult[0]?.value ?? 0;
		return {
			compositions: result,
			pagination: {
				total,
				limit,
				offset,
				hasMore: offset + result.length < total,
			},
		};
	} catch (err) {
		console.error("[getCompositionsFromDb]", err);
		return emptyCompositions();
	}
}

/** All composers with the fields the composers list shows. */
export async function getComposerProfilesFromDb() {
	const env = await getEnv();
	if (!env) return [];
	const db = getDb(env.DB);
	try {
		const [list, works] = await Promise.all([
			db.select().from(composers).orderBy(asc(composers.name)),
			db
				.select({ composerId: compositions.composerId, value: count(compositions.id) })
				.from(compositions)
				.groupBy(compositions.composerId),
		]);
		const workCount = new Map(works.map((w) => [w.composerId, w.value]));
		return list.map((c) => ({
			id: c.id,
			name: c.name,
			slug: c.slug,
			period: c.period,
			language: c.language,
			biography: c.biography,
			works: workCount.get(c.id) ?? 0,
		}));
	} catch (err) {
		console.error("[getComposerProfilesFromDb]", err);
		return [];
	}
}

/** One composer and their compositions, or null when the slug is unknown. */
export async function getComposerBySlugFromDb(slug: string) {
	const env = await getEnv();
	if (!env) return null;
	const db = getDb(env.DB);
	try {
		const [composer] = await db
			.select()
			.from(composers)
			.where(eq(composers.slug, slug))
			.limit(1);
		if (!composer) return null;
		const works = await db
			.select({
				id: compositions.id,
				title: compositions.title,
				slug: compositions.slug,
				tala: compositions.tala,
				type: compositions.type,
				language: compositions.language,
				ragaName: ragas.name,
				ragaSlug: ragas.slug,
			})
			.from(compositions)
			.leftJoin(ragas, eq(compositions.ragaId, ragas.id))
			.where(eq(compositions.composerId, composer.id))
			.orderBy(asc(compositions.title));
		return { composer, works };
	} catch (err) {
		console.error("[getComposerBySlugFromDb]", err);
		return null;
	}
}

/** Slugs of everything that has its own page, for the sitemap. */
export async function getAllSlugsFromDb() {
	const env = await getEnv();
	const empty = { ragas: [] as string[], compositions: [] as string[], composers: [] as string[] };
	if (!env) return empty;
	const db = getDb(env.DB);
	try {
		const [r, k, c] = await Promise.all([
			db.select({ slug: ragas.slug }).from(ragas),
			db.select({ slug: compositions.slug }).from(compositions),
			db
				.selectDistinct({ slug: composers.slug })
				.from(composers)
				.innerJoin(compositions, eq(compositions.composerId, composers.id)),
		]);
		return {
			ragas: r.map((x) => x.slug),
			compositions: k.map((x) => x.slug),
			composers: c.map((x) => x.slug),
		};
	} catch (err) {
		console.error("[getAllSlugsFromDb]", err);
		return empty;
	}
}

/** One raga with the compositions set in it, or null when the slug is unknown. */
export async function getRagaBySlugFromDb(slug: string) {
	const env = await getEnv();
	if (!env) return null;
	const db = getDb(env.DB);
	try {
		const [raga] = await db.select().from(ragas).where(eq(ragas.slug, slug)).limit(1);
		if (!raga) return null;
		const isAlias = RAGA_ALIASES[raga.slug] !== undefined;
		const works = await db
			.select({
				id: compositions.id,
				title: compositions.title,
				slug: compositions.slug,
				tala: compositions.tala,
				composerName: composers.name,
				composerSlug: composers.slug,
			})
			.from(compositions)
			.leftJoin(composers, eq(compositions.composerId, composers.id))
			.where(eq(compositions.ragaId, raga.id))
			.orderBy(asc(compositions.title));
		const janyas = await db
			.select({ name: ragas.name, slug: ragas.slug })
			.from(ragas)
			.where(
				and(
					eq(ragas.type, "janya"),
					ne(ragas.slug, raga.slug),
					// A melakarta filed under its everyday name (Kalyani) parents the janyas
					// that name its formal one (Mechakalyani).
					isAlias && raga.melakarta
						? or(eq(ragas.melakarta, raga.name), eq(ragas.melakarta, raga.melakarta))!
						: eq(ragas.melakarta, raga.name),
				),
			)
			.orderBy(asc(ragas.name));
		const [parent] = raga.melakarta
			? await db
					.select({ name: ragas.name, slug: ragas.slug })
					.from(ragas)
					.where(eq(ragas.name, raga.melakarta))
					.limit(1)
			: [];
		return { raga, works, janyas, parent: parent ?? null };
	} catch (err) {
		console.error("[getRagaBySlugFromDb]", err);
		return null;
	}
}

/** How many ragas, compositions and composers the site holds. */
export async function getCountsFromDb() {
	const env = await getEnv();
	const empty = { ragas: 0, compositions: 0, composers: 0 };
	if (!env) return empty;
	const db = getDb(env.DB);
	try {
		const [r, k, c] = await Promise.all([
			db.select({ value: count(ragas.id) }).from(ragas),
			db.select({ value: count(compositions.id) }).from(compositions),
			// Composers with at least one composition here, to match the composers page.
			db.select({ value: countDistinct(compositions.composerId) }).from(compositions),
		]);
		return {
			ragas: r[0]?.value ?? 0,
			compositions: k[0]?.value ?? 0,
			composers: c[0]?.value ?? 0,
		};
	} catch (err) {
		console.error("[getCountsFromDb]", err);
		return empty;
	}
}

/** Every raga with its scale and how many compositions are set in it, for the ragas index. */
export async function getRagaIndexFromDb() {
	const env = await getEnv();
	if (!env) return [];
	const db = getDb(env.DB);
	try {
		const [list, works] = await Promise.all([
			db
				.select({
					id: ragas.id,
					name: ragas.name,
					slug: ragas.slug,
					type: ragas.type,
					melakarta: ragas.melakarta,
					arohanam: ragas.arohanam,
					avarohanam: ragas.avarohanam,
				})
				.from(ragas)
				.orderBy(asc(ragas.name)),
			db
				.select({ ragaId: compositions.ragaId, value: count(compositions.id) })
				.from(compositions)
				.groupBy(compositions.ragaId),
		]);
		const workCount = new Map(works.map((w) => [w.ragaId, w.value]));
		return list.map((r) => ({ ...r, works: workCount.get(r.id) ?? 0 }));
	} catch (err) {
		console.error("[getRagaIndexFromDb]", err);
		return [];
	}
}

/** Every composition with its raga and composer, for the compositions index. */
export async function getCompositionIndexFromDb() {
	const env = await getEnv();
	if (!env) return [];
	const db = getDb(env.DB);
	try {
		return await db
			.select({
				id: compositions.id,
				title: compositions.title,
				slug: compositions.slug,
				tala: compositions.tala,
				type: compositions.type,
				language: compositions.language,
				ragaName: ragas.name,
				ragaSlug: ragas.slug,
				composerName: composers.name,
				composerSlug: composers.slug,
			})
			.from(compositions)
			.leftJoin(ragas, eq(compositions.ragaId, ragas.id))
			.leftJoin(composers, eq(compositions.composerId, composers.id))
			.orderBy(asc(compositions.title));
	} catch (err) {
		console.error("[getCompositionIndexFromDb]", err);
		return [];
	}
}

/** One composition with its raga and composer, or null when the slug is unknown. */
export async function getCompositionBySlugFromDb(slug: string) {
	const env = await getEnv();
	if (!env) return null;
	const db = getDb(env.DB);
	try {
		const [row] = await db
			.select({ composition: compositions, raga: ragas, composer: composers })
			.from(compositions)
			.leftJoin(ragas, eq(compositions.ragaId, ragas.id))
			.leftJoin(composers, eq(compositions.composerId, composers.id))
			.where(eq(compositions.slug, slug))
			.limit(1);
		return row ?? null;
	} catch (err) {
		console.error("[getCompositionBySlugFromDb]", err);
		return null;
	}
}
