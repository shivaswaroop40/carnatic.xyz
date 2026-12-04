"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Swaras } from "@/components/ragas/Swaras";
import { chakraOf } from "@/lib/raga-structure";

export interface RagaRow {
	id: number;
	name: string;
	slug: string;
	arohanam: string;
	avarohanam: string;
	works: number;
	isMela: boolean;
	/** Melakarta number, for melakartas. */
	number: number | null;
	/** Parent melakarta for a janya; the formal name for a melakarta listed under its everyday name. */
	parent: string | null;
}

type Kind = "all" | "melakarta" | "janya";

const KINDS: { value: Kind; label: string }[] = [
	{ value: "all", label: "All" },
	{ value: "melakarta", label: "Melakarta" },
	{ value: "janya", label: "Janya" },
];

export function RagasClient({ ragas }: { ragas: RagaRow[] }) {
	const [q, setQ] = useState("");
	const [kind, setKind] = useState<Kind>("all");

	const shown = useMemo(() => {
		const needle = q.trim().toLowerCase();
		const list = ragas.filter((r) => {
			if (kind === "melakarta" && !r.isMela) return false;
			if (kind === "janya" && r.isMela) return false;
			if (!needle) return true;
			return r.name.toLowerCase().includes(needle) || (r.parent ?? "").toLowerCase().includes(needle);
		});
		if (kind === "melakarta") {
			return [...list].sort((a, b) => (a.number ?? 99) - (b.number ?? 99));
		}
		return list;
	}, [ragas, q, kind]);

	return (
		<>
			<div className="mb-6 flex flex-wrap items-center gap-3">
				<label className="relative block w-full sm:w-80">
					<span className="sr-only">Search ragas</span>
					<Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
					<input
						type="search"
						value={q}
						onChange={(e) => setQ(e.target.value)}
						placeholder="Search by raga or parent"
						className="h-11 w-full rounded-full border border-border bg-card pl-10 pr-4 text-[15px] text-foreground placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:outline-none"
					/>
				</label>
				<div className="flex gap-1.5" role="group" aria-label="Kind of raga">
					{KINDS.map((k) => (
						<button
							key={k.value}
							type="button"
							aria-pressed={kind === k.value}
							onClick={() => setKind(k.value)}
							className={`h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
								kind === k.value
									? "border-foreground bg-foreground text-background"
									: "border-border bg-card text-foreground hover:border-foreground"
							}`}
						>
							{k.label}
						</button>
					))}
				</div>
				<p className="ml-auto text-sm text-muted-foreground" aria-live="polite">
					{shown.length} {shown.length === 1 ? "raga" : "ragas"}
				</p>
			</div>

			{shown.length === 0 ? (
				<p className="border-y border-border py-12 text-center text-muted-foreground">
					No raga matches “{q.trim()}”.
				</p>
			) : (
				<ul className="border-t border-border">
					{shown.map((r, i) => {
						// In the melakarta view, mark where each chakra of six begins.
						const chakra = kind === "melakarta" && !q.trim() && r.number ? chakraOf(r.number) : null;
						const prev = i > 0 ? shown[i - 1].number : null;
						const startsChakra = chakra && (prev === null || chakraOf(prev).index !== chakra.index);
						return (
						<li key={r.id} className="border-b border-border">
							{startsChakra && chakra && (
								<p className="border-b border-border bg-muted/50 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:px-3">
									Chakra {chakra.index} · {chakra.name}
								</p>
							)}
							<Link
								href={`/ragas/${r.slug}`}
								className="grid gap-x-6 gap-y-1.5 py-4 transition-colors hover:bg-muted/50 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:px-3 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,1fr)]"
							>
								<div>
									<h2 className="font-heading text-xl font-semibold leading-snug text-foreground">{r.name}</h2>
									<p className="mt-0.5 text-sm text-muted-foreground">
										{r.isMela
											? `Melakarta${r.number ? ` ${r.number}` : ""}${r.parent ? ` · ${r.parent}` : ""}`
											: r.parent
												? `Janya of ${r.parent}`
												: "Janya"}
										{r.works > 0 && ` · ${r.works} ${r.works === 1 ? "kriti" : "kritis"}`}
									</p>
								</div>
								<p className="flex items-baseline gap-3 font-mono text-[15px] text-foreground">
									<span className="w-3 shrink-0 font-sans text-xs text-muted-foreground" aria-hidden>↑</span>
									<Swaras text={r.arohanam} direction="up" />
								</p>
								<p className="flex items-baseline gap-3 font-mono text-[15px] text-foreground sm:col-start-2 lg:col-start-3">
									<span className="w-3 shrink-0 font-sans text-xs text-muted-foreground" aria-hidden>↓</span>
									<Swaras text={r.avarohanam} direction="down" />
								</p>
							</Link>
						</li>
						);
					})}
				</ul>
			)}
		</>
	);
}
