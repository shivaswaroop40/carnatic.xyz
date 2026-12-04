"use client";

import { useEffect, useState } from "react";
import { ReviewsList } from "@/components/ragas/ReviewsList";
import { fetchRagaComments, type RagaComment } from "@/lib/api/ragas";
import { useAuthAvailable } from "@/lib/auth-available";

/** Loads a raga's comments in the browser so the page itself can render on the server. */
export function RagaComments({ slug }: { slug: string }) {
	const canPost = useAuthAvailable();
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
	// With sign-in off nobody can comment, so an empty list is just noise.
	if (!canPost && comments.length === 0) return null;
	return <ReviewsList slug={slug} initialComments={comments} />;
}
