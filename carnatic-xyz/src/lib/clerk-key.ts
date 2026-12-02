/** True when a real Clerk publishable key is configured, so auth can be turned on. */
export function hasValidClerkKey(): boolean {
	const key = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
	return (
		typeof key === "string" &&
		key.length > 20 &&
		(key.startsWith("pk_test_") || key.startsWith("pk_live_")) &&
		!key.includes("placeholder")
	);
}
