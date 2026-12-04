import { octaveOf, parseScale, type ScaleNote } from "@/lib/gamaka/scale";

/** One swara: the letter, its variant as a subscript, and a dot above or below for the octave. */
export function Swara({ note }: { note: ScaleNote }) {
	const octave = octaveOf(note);
	return (
		<span className="inline-flex items-baseline whitespace-nowrap">
			<span className="relative">
				{note.name[0]}
				{octave !== 0 && (
					<span
						aria-hidden
						className={`absolute left-1/2 size-[0.17em] -translate-x-1/2 rounded-full bg-current ${
							octave > 0 ? "top-[0.02em]" : "bottom-[-0.12em]"
						}`}
					/>
				)}
			</span>
			{note.name[1] && <sub className="bottom-[-0.15em] text-[0.62em] leading-none">{note.name[1]}</sub>}
		</span>
	);
}

/** A scale as a row of swaras. Falls back to the stored text when it cannot be parsed. */
export function Swaras({
	text,
	direction,
	className = "",
}: {
	text: string;
	direction: "up" | "down";
	className?: string;
}) {
	const notes = parseScale(text, direction);
	if (!notes) return <span className={className}>{text}</span>;
	const spoken = notes
		.map((n) => n.name + (octaveOf(n) > 0 ? " upper" : octaveOf(n) < 0 ? " lower" : ""))
		.join(", ");
	return (
		<span className={`inline-flex flex-wrap gap-x-[0.55em] ${className}`} role="img" aria-label={spoken}>
			{notes.map((note, i) => (
				<Swara key={i} note={note} />
			))}
		</span>
	);
}
