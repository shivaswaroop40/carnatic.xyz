"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Square } from "lucide-react";
import { buildCurve, playDrone, playViolin, type Curve, type Voice } from "@/lib/gamaka/engine";
import { GENERAL_RULES, RAGA_ALIASES, RAGA_GAMAKAS } from "@/lib/gamaka/rules";
import { Swara } from "@/components/ragas/Swaras";
import { displaySwara, parseScale, type ScaleNote } from "@/lib/gamaka/scale";

type Direction = "up" | "down";

interface ScalePlayerProps {
	slug: string;
	arohanam: string;
	avarohanam: string;
}

const X0 = 6;
const X1 = 994;
const TOP = 12;
const BOTTOM = 178;
const DRONE_LEAD = 0.7;

function keyOf(semi: number): number {
	return semi === 12 ? 12 : ((semi % 12) + 12) % 12;
}

export function ScalePlayer({ slug, arohanam, avarohanam }: ScalePlayerProps) {
	const scales = useMemo(() => {
		const up = parseScale(arohanam, "up");
		const down = parseScale(avarohanam, "down");
		return up && down ? { up, down } : null;
	}, [arohanam, avarohanam]);

	const documented = RAGA_GAMAKAS[RAGA_ALIASES[slug] ?? slug];
	const [plain, setPlain] = useState(false);
	const [drone, setDrone] = useState(true);
	const [shown, setShown] = useState<Direction>("up");
	const [playing, setPlaying] = useState<Direction | null>(null);
	const [progress, setProgress] = useState<number | null>(null);
	const [activeKey, setActiveKey] = useState<number | null>(null);

	const ctxRef = useRef<AudioContext | null>(null);
	const voicesRef = useRef<Voice[]>([]);
	const frameRef = useRef(0);

	const rules = plain ? null : (documented?.rules ?? GENERAL_RULES);
	const curves = useMemo(() => {
		if (!scales) return null;
		return {
			up: buildCurve(scales.up, "up", rules),
			down: buildCurve(scales.down, "down", rules),
		};
	}, [scales, rules]);

	function stop() {
		for (const voice of voicesRef.current) voice.stop();
		voicesRef.current = [];
		cancelAnimationFrame(frameRef.current);
		setPlaying(null);
		setProgress(null);
		setActiveKey(null);
	}

	useEffect(() => {
		return () => {
			for (const voice of voicesRef.current) voice.stop();
			cancelAnimationFrame(frameRef.current);
			void ctxRef.current?.close();
		};
	}, []);

	function audio(): AudioContext {
		if (!ctxRef.current) ctxRef.current = new AudioContext();
		if (ctxRef.current.state === "suspended") void ctxRef.current.resume();
		return ctxRef.current;
	}

	function follow(ctx: AudioContext, curve: Curve, notes: ScaleNote[], startAt: number) {
		const tick = () => {
			const t = ctx.currentTime - startAt;
			if (t > curve.duration + 0.4) {
				stop();
				return;
			}
			setProgress(Math.min(1, Math.max(0, t) / curve.duration));
			const mark = curve.marks.find((m) => t >= m.start && t < m.end);
			setActiveKey(mark ? keyOf(notes[mark.index].semi) : null);
			frameRef.current = requestAnimationFrame(tick);
		};
		frameRef.current = requestAnimationFrame(tick);
	}

	function play(direction: Direction) {
		if (!scales || !curves) return;
		if (playing === direction) {
			stop();
			return;
		}
		stop();
		const ctx = audio();
		const curve = curves[direction];
		const startAt = ctx.currentTime + (drone ? DRONE_LEAD : 0.05);
		if (drone) {
			voicesRef.current.push(
				playDrone(ctx, ctx.destination, ctx.currentTime, curve.duration + 2 * DRONE_LEAD),
			);
		}
		voicesRef.current.push(playViolin(ctx, ctx.destination, curve, startAt));
		setShown(direction);
		setPlaying(direction);
		follow(ctx, curve, scales[direction], startAt);
	}

	function playKey(note: ScaleNote) {
		stop();
		const ctx = audio();
		const curve = buildCurve([note], "up", null);
		voicesRef.current.push(playViolin(ctx, ctx.destination, curve, ctx.currentTime + 0.02));
		setActiveKey(keyOf(note.semi));
		window.setTimeout(() => setActiveKey(null), 700);
	}

	if (!scales || !curves) {
		return (
			<div className="rounded-2xl border border-border bg-card p-6">
				<ScaleText label="Arohanam" text={arohanam} />
				<ScaleText label="Avarohanam" text={avarohanam} />
				<p className="mt-4 text-sm text-muted-foreground">
					This scale cannot be played yet.
				</p>
			</div>
		);
	}

	// One key per semitone from Sa to upper Sa; the raga's own notes are filled.
	const keyNotes = new Map<number, ScaleNote>();
	for (const note of [...scales.up, ...scales.down]) {
		const key = keyOf(note.semi);
		if (!keyNotes.has(key)) {
			keyNotes.set(key, { name: note.name, semi: key === 12 ? 12 : key });
		}
	}
	if (keyNotes.has(0) && !keyNotes.has(12)) keyNotes.set(12, { name: "S", semi: 12 });

	const all = [...curves.up.semis, ...curves.down.semis];
	const low = Math.floor(Math.min(...all)) - 0.6;
	const high = Math.ceil(Math.max(...all)) + 0.6;
	const y = (semi: number) => BOTTOM - ((semi - low) / (high - low)) * (BOTTOM - TOP);
	const curve = curves[shown];
	const path = curve.semis
		.filter((_, i) => i % 2 === 0)
		.map((semi, i, list) => {
			const x = X0 + ((X1 - X0) * i) / (list.length - 1);
			return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y(semi).toFixed(1)}`;
		})
		.join("");
	const gridNotes = new Map<number, ScaleNote>();
	for (const note of scales[shown]) gridNotes.set(note.semi, note);

	const pct = (semi: number) => `${(y(semi) / 190) * 100}%`;

	return (
		<div className="rounded-2xl border border-border bg-card p-4 sm:p-7">
			<div className="relative mb-4 h-52 overflow-hidden rounded-xl bg-background sm:mb-5 sm:h-56">
				{[...gridNotes.values()].map((note) => (
					<span
						key={note.semi}
						aria-hidden
						className="absolute left-2 -translate-y-1/2 text-[11px] leading-none text-muted-foreground sm:left-3 sm:text-xs"
						style={{ top: pct(note.semi) }}
					>
						<Swara note={note} />
					</span>
				))}
				<svg
					viewBox="0 0 1000 190"
					preserveAspectRatio="none"
					className="absolute inset-y-0 left-8 right-0 h-full w-[calc(100%-2rem)] sm:left-10 sm:w-[calc(100%-2.5rem)]"
					role="img"
					aria-label={`Pitch over time for the ${shown === "up" ? "arohanam" : "avarohanam"}`}
				>
					{[...gridNotes.values()].map((note) => (
						<line
							key={note.semi}
							x1={X0}
							x2={X1}
							y1={y(note.semi)}
							y2={y(note.semi)}
							className="stroke-border"
							strokeWidth={1}
							vectorEffect="non-scaling-stroke"
						/>
					))}
					<path
						d={path}
						fill="none"
						className="stroke-primary"
						strokeWidth={2.5}
						strokeLinejoin="round"
						strokeLinecap="round"
						vectorEffect="non-scaling-stroke"
					/>
					{progress !== null && (
						<line
							x1={X0 + (X1 - X0) * progress}
							x2={X0 + (X1 - X0) * progress}
							y1={4}
							y2={186}
							className="stroke-foreground"
							strokeWidth={1.5}
							vectorEffect="non-scaling-stroke"
						/>
					)}
				</svg>
			</div>

			{/* One key per semitone on wide screens; on a phone only the raga's own notes, so they stay big enough to press. */}
			<div className="flex gap-1 sm:gap-1.5">
				{Array.from({ length: 13 }, (_, key) => {
					const note = keyNotes.get(key);
					const lit = activeKey === key;
					if (!note) {
						return <div key={key} aria-hidden className="hidden h-14 flex-1 rounded-lg bg-muted/60 sm:block" />;
					}
					return (
						<button
							key={key}
							type="button"
							onClick={() => playKey(note)}
							aria-label={`Play ${displaySwara(note)}`}
							className={`h-14 min-w-0 flex-1 rounded-lg text-sm font-semibold text-primary-foreground transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
								lit ? "-translate-y-0.5 bg-primary/75" : "bg-primary hover:bg-primary/85"
							}`}
						>
							<Swara note={note} />
						</button>
					);
				})}
			</div>

			<div className="mt-6 divide-y divide-border border-y border-border">
				{(["up", "down"] as const).map((direction) => (
					<div key={direction} className="flex items-center justify-between gap-4 py-3">
						<div className="min-w-0">
							<p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
								{direction === "up" ? "Arohanam" : "Avarohanam"}
							</p>
							<p className="mt-1 flex flex-wrap gap-x-[0.6em] font-mono text-lg text-foreground sm:text-xl">
								{scales[direction].map((note, i) => (
									<Swara key={i} note={note} />
								))}
							</p>
						</div>
						<button
							type="button"
							onClick={() => play(direction)}
							className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-foreground px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
						>
							{playing === direction ? (
								<>
									<Square className="size-3.5" aria-hidden /> Stop
								</>
							) : (
								<>
									<Play className="size-3.5" aria-hidden /> Play
								</>
							)}
						</button>
					</div>
				))}
			</div>

			<div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
				<Toggle pressed={!plain} onClick={() => { stop(); setPlain(false); }}>
					With gamakas
				</Toggle>
				<Toggle pressed={plain} onClick={() => { stop(); setPlain(true); }}>
					Plain notes
				</Toggle>
				<span className="sm:ml-auto">
					<Toggle pressed={drone} onClick={() => setDrone((d) => !d)}>
						Drone {drone ? "on" : "off"}
					</Toggle>
				</span>
			</div>

			<p className="mt-4 text-sm text-muted-foreground">
				The line is the pitch the violin follows; press a key to hear one note.{" "}
				{documented
					? `Gamaka source: ${documented.source}.`
					: "The gamakas here use general rules for each swara, not this raga's own, so treat them as approximate."}{" "}
				The sound is synthesised, not a recording.
			</p>
		</div>
	);
}

function ScaleText({ label, text }: { label: string; text: string }) {
	return (
		<div className="mb-3">
			<p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
			<p className="mt-1 font-mono text-lg text-foreground">{text}</p>
		</div>
	);
}

function Toggle({
	pressed,
	onClick,
	children,
}: {
	pressed: boolean;
	onClick: () => void;
	children: React.ReactNode;
}) {
	return (
		<button
			type="button"
			aria-pressed={pressed}
			onClick={onClick}
			className={`rounded-full border px-3 py-1 text-sm font-medium transition-colors ${
				pressed
					? "border-foreground bg-foreground text-background"
					: "border-border bg-card text-foreground hover:border-foreground"
			}`}
		>
			{children}
		</button>
	);
}
