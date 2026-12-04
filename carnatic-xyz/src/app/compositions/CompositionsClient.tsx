"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

export interface CompositionRow {
	id: number;
	title: string;
	slug: string;
	tala: string | null;
	type: string;
	language: string;
	ragaName: string | null;
	ragaSlug: string | null;
	composerName: string | null;
	composerSlug: string | null;
}

const selectClass =
	"h-11 rounded-full border border-border bg-card px-4 text-sm text-foreground focus-visible:border-foreground focus-visible:outline-none";

export function CompositionsClient({ compositions }: { compositions: CompositionRow[] }) {
	const [q, setQ] = useState("");
	const [composer, setComposer] = useState("");
	const [raga, setRaga] = useState("");

	const composers = useMemo(() => unique(compositions.map((c) => c.composerName)), [compositions]);
	const ragas = useMemo(() => unique(compositions.map((c) => c.ragaName)), [compositions]);

	const shown = useMemo(() => {
		const needle = q.trim().toLowerCase();
		return compositions.filter((c) => {
			if (composer && c.composerName !== composer) return false;
			if (raga && c.ragaName !== raga) return false;
			if (!needle) return true;
			return [c.title, c.ragaName, c.composerName, c.tala].some((v) => v?.toLowerCase().includes(needle));
		});
	}, [compositions, q, composer, raga]);

	return (
		<>
			<div className="mb-6 flex flex-wrap items-center gap-3">
				<label className="relative block w-full sm:w-80">
					<span className="sr-only">Search compositions</span>
					<Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
					<input
						type="search"
						value={q}
						onChange={(e) => setQ(e.target.value)}
						placeholder="Search by title, raga or composer"
						className="h-11 w-full rounded-full border border-border bg-card pl-10 pr-4 text-[15px] text-foreground placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:outline-none"
					/>
				</label>
				<select aria-label="Composer" value={composer} onChange={(e) => setComposer(e.target.value)} className={`${selectClass} w-[calc(50%-0.375rem)] min-w-0 sm:w-auto`}>
					<option value="">All composers</option>
					{composers.map((name) => (
						<option key={name}>{name}</option>
					))}
				</select>
				<select aria-label="Raga" value={raga} onChange={(e) => setRaga(e.target.value)} className={`${selectClass} w-[calc(50%-0.375rem)] min-w-0 sm:w-auto`}>
					<option value="">All ragas</option>
					{ragas.map((name) => (
						<option key={name}>{name}</option>
					))}
				</select>
				<p className="w-full text-sm text-muted-foreground sm:ml-auto sm:w-auto" aria-live="polite">
					{shown.length} {shown.length === 1 ? "composition" : "compositions"}
				</p>
			</div>

			{shown.length === 0 ? (
				<p className="border-y border-border py-12 text-center text-muted-foreground">
					Nothing matches those filters.
				</p>
			) : (
				<div role="table" aria-label="Compositions" className="border-t border-border">
					<div
						role="row"
						className="hidden grid-cols-[minmax(0,2.2fr)_minmax(0,1.3fr)_minmax(0,1.6fr)_minmax(0,1fr)] gap-x-6 border-b border-border px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground md:grid"
					>
						<span role="columnheader">Title</span>
						<span role="columnheader">Raga</span>
						<span role="columnheader">Composer</span>
						<span role="columnheader">Tala</span>
					</div>
					{shown.map((c) => (
						<div
							key={c.id}
							role="row"
							className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 border-b border-border py-3.5 md:grid md:gap-x-6 md:grid-cols-[minmax(0,2.2fr)_minmax(0,1.3fr)_minmax(0,1.6fr)_minmax(0,1fr)] md:items-baseline md:px-3"
						>
							<span role="cell" className="w-full md:w-auto">
								<Link href={`/compositions/${c.slug}`} className="font-heading text-lg font-semibold text-foreground hover:text-primary hover:underline">
									{c.title}
								</Link>
							</span>
							<span role="cell" className="text-[15px]">
								{c.ragaSlug && c.ragaName ? (
									<Link href={`/ragas/${c.ragaSlug}`} className="text-primary hover:underline">
										{c.ragaName}
									</Link>
								) : (
									<span className="text-muted-foreground">—</span>
								)}
							</span>
							<span role="cell" className="text-[15px] text-foreground before:mr-2 before:text-muted-foreground before:content-['·'] md:before:content-none">
								{c.composerSlug && c.composerName ? (
									<Link href={`/composers/${c.composerSlug}`} className="hover:text-primary hover:underline">
										{c.composerName}
									</Link>
								) : (
									<span className="text-muted-foreground">—</span>
								)}
							</span>
							<span role="cell" className="text-[15px] text-muted-foreground before:mr-2 before:content-['·'] md:before:content-none">{c.tala ?? "—"}</span>
						</div>
					))}
				</div>
			)}
		</>
	);
}

function unique(values: (string | null)[]): string[] {
	return [...new Set(values.filter((v): v is string => !!v))].sort((a, b) => a.localeCompare(b));
}
