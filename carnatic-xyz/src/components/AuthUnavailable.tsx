import Link from "next/link";

/** Shown on the sign-in and sign-up pages while accounts are not switched on. */
export function AuthUnavailable() {
	return (
		<div className="container mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
			<h1 className="font-heading text-2xl font-bold text-foreground">
				Accounts aren&apos;t open yet
			</h1>
			<p className="mt-3 text-muted-foreground">
				Everything on carnatic.xyz can be read without signing in.
			</p>
			<Link href="/" className="mt-6 text-sm font-medium text-primary hover:underline">
				Back to home
			</Link>
		</div>
	);
}
