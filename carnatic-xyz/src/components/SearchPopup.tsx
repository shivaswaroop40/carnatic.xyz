"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const DEBOUNCE_MS = 200;

interface SearchResult {
	ragas: Array<{ id: number; name: string; slug: string }>;
	compositions: Array<{ id: number; title: string; slug: string }>;
	composers: Array<{ id: number; name: string; slug: string }>;
	questions: Array<{ id: number; title: string; slug: string }>;
}

export function SearchPopup({
	open,
	onClose,
}: {
	open: boolean;
	onClose: () => void;
}) {
	const router = useRouter();
	const [query, setQuery] = useState("");
	const [results, setResults] = useState<SearchResult | null>(null);
	const [loading, setLoading] = useState(false);
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		if (open) {
			setQuery("");
			setResults(null);
			setTimeout(() => inputRef.current?.focus(), 0);
		}
	}, [open]);

	useEffect(() => {
		if (!open) return;
		const q = query.trim();
		if (q.length < 2) {
			setResults(null);
			return;
		}
		const t = setTimeout(async () => {
			setLoading(true);
			try {
				const res = await fetch(`/api/search/global?q=${encodeURIComponent(q)}`);
				const data = (await res.json()) as SearchResult | { error: string };
				if ("error" in data) {
					setResults({ ragas: [], compositions: [], composers: [], questions: [] });
				} else {
					setResults({
						ragas: data.ragas ?? [],
						compositions: data.compositions ?? [],
						composers: data.composers ?? [],
						questions: data.questions ?? [],
					});
				}
			} catch {
				setResults({ ragas: [], compositions: [], composers: [], questions: [] });
			} finally {
				setLoading(false);
			}
		}, DEBOUNCE_MS);
		return () => clearTimeout(t);
	}, [query, open]);

	const handleKeyDown = useCallback(
		(e: React.KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		},
		[onClose],
	);

	const go = useCallback(
		(href: string) => {
			onClose();
			router.push(href);
		},
		[onClose, router],
	);

	if (!open) return null;

	const groups = results
		? [
				{ label: "Ragas", items: results.ragas.map((r) => ({ href: `/ragas/${r.slug}`, text: r.name })) },
				{
					label: "Compositions",
					items: results.compositions.map((c) => ({ href: `/compositions/${c.slug}`, text: c.title })),
				},
				{ label: "Composers", items: results.composers.map((c) => ({ href: `/composers/${c.slug}`, text: c.name })) },
				{ label: "Q&A", items: results.questions.map((q) => ({ href: `/learn/questions/${q.slug}`, text: q.title })) },
			]
		: [];
	const hasAny = groups.some((g) => g.items.length > 0);
	const searched = query.trim().length >= 2;

	return (
		<>
			<div
				className="fixed inset-0 z-50 bg-black/50"
				aria-hidden
				onClick={onClose}
			/>
			<div
				role="dialog"
				aria-modal="true"
				aria-label="Search"
				className="fixed left-1/2 top-[15%] z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 rounded-xl border border-border bg-background p-4 shadow-xl"
				onKeyDown={handleKeyDown}
			>
				<div className="flex items-center gap-2 border-b border-border pb-3">
					<Search className="size-5 shrink-0 text-muted-foreground" />
					<Input
						ref={inputRef}
						type="search"
						placeholder="Search ragas, compositions, composers…"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						className="border-0 p-0 shadow-none focus-visible:ring-0"
						autoComplete="off"
					/>
				</div>
				<div className="mt-3 max-h-[60vh] overflow-y-auto">
					{!searched && (
						<p className="text-muted-foreground text-sm">
							Type at least 2 characters to search.
						</p>
					)}
					{searched && loading && (
						<p className="text-muted-foreground text-sm">Searching…</p>
					)}
					{searched && !loading && results && !hasAny && (
						<p className="text-muted-foreground text-sm">No results found.</p>
					)}
					{searched && !loading && hasAny && results && (
						<div className="space-y-4">
							{groups.map(
								(group) =>
									group.items.length > 0 && (
										<div key={group.label}>
											<h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
												{group.label}
											</h3>
											<ul className="space-y-1">
												{group.items.map((item) => (
													<li key={item.href}>
														<Link
															href={item.href}
															onClick={(e) => {
																e.preventDefault();
																go(item.href);
															}}
															className="block rounded-md px-2 py-1.5 text-sm hover:bg-accent"
														>
															{item.text}
														</Link>
													</li>
												))}
											</ul>
										</div>
									),
							)}
						</div>
					)}
				</div>
			</div>
		</>
	);
}
