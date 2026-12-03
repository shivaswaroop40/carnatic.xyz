"use client";

import { useEffect, useState } from "react";
import { ReviewsList } from "@/components/ragas/ReviewsList";
import { fetchRagaComments, type RagaComment } from "@/lib/api/ragas";

/** Loads a raga's comments in the browser so the page itself can render on the server. */
export function RagaComments({ slug }: { slug: string }) {
	const [comments, setComments] = useState<RagaComment[]>([]);
	useEffect(() => {
		let cancelled = false;
		fetchRagaComments(slug)
			.then((r) => {
				if (!cancelled) setComments(r.comments ?? []);
			})
			.catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [slug]);
	return <ReviewsList slug={slug} initialComments={comments} />;
}
