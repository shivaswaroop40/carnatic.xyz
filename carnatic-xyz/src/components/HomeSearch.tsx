"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { SearchPopup } from "@/components/SearchPopup";

/** The search field on the home page. It opens the same search as the header icon. */
export function HomeSearch() {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			const target = e.target as HTMLElement | null;
			const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
			if (e.key === "/" && !typing) {
				e.preventDefault();
				setOpen(true);
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);

	return (
		<>
			<SearchPopup open={open} onClose={() => setOpen(false)} />
			<button
				type="button"
				onClick={() => setOpen(true)}
				className="flex w-full max-w-xl items-center gap-3 rounded-2xl border-[1.5px] border-foreground bg-card px-5 py-4 text-left text-lg text-muted-foreground transition-shadow hover:shadow-md"
			>
				<Search className="size-5 shrink-0" aria-hidden />
				<span>Search ragas, kritis, composers</span>
				<kbd className="ml-auto hidden rounded-md border border-border px-1.5 py-0.5 font-sans text-xs sm:block">
					/
				</kbd>
			</button>
		</>
	);
}
