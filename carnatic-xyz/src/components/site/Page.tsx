import Link from "next/link";

/** The one page column every page sits in, so every page starts at the same left edge. */
export function Page({ children, className = "" }: { children: React.ReactNode; className?: string }) {
	return <div className={`container pb-20 pt-10 sm:pt-12 ${className}`}>{children}</div>;
}

export function PageHeader({
	title,
	lede,
	back,
	children,
}: {
	title: string;
	lede?: React.ReactNode;
	back?: { href: string; label: string };
	children?: React.ReactNode;
}) {
	return (
		<header className="mb-8">
			{back && (
				<Link href={back.href} className="mb-3 inline-block text-sm text-muted-foreground hover:text-foreground">
					← {back.label}
				</Link>
			)}
			<div className="flex flex-wrap items-end justify-between gap-4">
				<h1 className="font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl">{title}</h1>
				{children}
			</div>
			{lede && <p className="mt-3 max-w-2xl text-muted-foreground">{lede}</p>}
		</header>
	);
}
