import type { Focal, RagaRules } from "./types";
import { SWARA_SEMITONES, type ScaleNote } from "./scale";

/** Sa at D sharp, where a solo Carnatic violin usually sits. */
export const SA_HZ = 311.13;
const RATE = 400;

export interface Curve {
	/** Pitch in semitones above middle Sa, sampled RATE times a second. */
	semis: number[];
	duration: number;
	/** When each note of the scale starts and ends, for highlighting. */
	marks: { start: number; end: number; index: number }[];
}

function ease(x: number): number {
	return (1 - Math.cos(Math.PI * x)) / 2;
}

/** How long each swara of a scale is held, in seconds. First and last are a little longer. */
function noteDuration(index: number, count: number): number {
	if (index === count - 1) return 1.4;
	return index === 0 ? 0.9 : 1.0;
}

/**
 * Build one continuous pitch line for a scale.
 * Slides take 100 ms or 50 ms per semitone, whichever is longer (capped at 400 ms);
 * the held pitches share what is left of each note in proportion to their weights.
 */
export function buildCurve(
	notes: ScaleNote[],
	direction: "up" | "down",
	rules: RagaRules | null,
): Curve {
	const semis: number[] = [];
	const marks: Curve["marks"] = [];
	let time = 0;
	let previous: number | null = null;

	notes.forEach((note, index) => {
		const duration = noteDuration(index, notes.length);
		const octaveBase = note.semi - SWARA_SEMITONES[note.name];
		const rule = rules?.[note.name]?.[direction];
		const focals: Focal[] =
			rule && rule.length > 0
				? rule.map(([p, w]) => [p + octaveBase, w])
				: [[note.semi, 1]];

		let from = previous ?? focals[0][0];
		const moves = focals.map(([pitch]) => {
			const gap = Math.abs(pitch - from);
			from = pitch;
			return gap < 0.01 ? 0 : Math.min(0.4, Math.max(0.1, 0.05 * gap));
		});
		const moveTotal = moves.reduce((a, b) => a + b, 0);
		const weightTotal = focals.reduce((a, f) => a + f[1], 0);
		const squeeze = moveTotal > duration * 0.85 ? (duration * 0.85) / moveTotal : 1;
		const hold = duration - moveTotal * squeeze;

		from = previous ?? focals[0][0];
		focals.forEach(([pitch, weight], i) => {
			const moveSamples = Math.round(moves[i] * squeeze * RATE);
			const holdShare = weightTotal > 0 ? weight / weightTotal : i === focals.length - 1 ? 1 : 0;
			const holdSamples = Math.round(hold * holdShare * RATE);
			for (let k = 0; k < moveSamples; k++) {
				semis.push(from + (pitch - from) * ease((k + 1) / moveSamples));
			}
			for (let k = 0; k < holdSamples; k++) semis.push(pitch);
			from = pitch;
		});

		marks.push({ start: time, end: time + duration, index });
		time += duration;
		previous = from;
	});

	return { semis, duration: semis.length / RATE, marks };
}

export interface Voice {
	stop(): void;
}

const waves = new WeakMap<BaseAudioContext, PeriodicWave>();
const noises = new WeakMap<BaseAudioContext, AudioBuffer>();

function stringWave(ctx: BaseAudioContext): PeriodicWave {
	let wave = waves.get(ctx);
	if (!wave) {
		const count = 40;
		const real = new Float32Array(count + 1);
		const imag = new Float32Array(count + 1);
		for (let n = 1; n <= count; n++) imag[n] = 1 / Math.pow(n, 1.2);
		wave = ctx.createPeriodicWave(real, imag);
		waves.set(ctx, wave);
	}
	return wave;
}

function bowNoise(ctx: BaseAudioContext): AudioBuffer {
	let buffer = noises.get(ctx);
	if (!buffer) {
		buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
		const data = buffer.getChannelData(0);
		for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
		noises.set(ctx, buffer);
	}
	return buffer;
}

function filter(
	ctx: BaseAudioContext,
	type: BiquadFilterType,
	frequency: number,
	q = 0.7,
	gain = 0,
): BiquadFilterNode {
	const node = ctx.createBiquadFilter();
	node.type = type;
	node.frequency.value = frequency;
	node.Q.value = q;
	node.gain.value = gain;
	return node;
}

/**
 * Play a pitch curve on a bowed-string voice: one oscillator for the whole phrase,
 * no vibrato, a little bow noise, and body resonances that stay fixed while the pitch
 * slides through them.
 */
export function playViolin(
	ctx: BaseAudioContext,
	destination: AudioNode,
	curve: Curve,
	at: number,
): Voice {
	const string = ctx.createOscillator();
	string.setPeriodicWave(stringWave(ctx));
	const noise = ctx.createBufferSource();
	noise.buffer = bowNoise(ctx);
	noise.loop = true;
	const noiseBand = filter(ctx, "bandpass", 2400, 0.8);
	const noiseLevel = ctx.createGain();
	noiseLevel.gain.value = 0.018;
	const bow = ctx.createGain();
	const output = ctx.createGain();
	output.gain.value = 0.28;

	const body = [
		filter(ctx, "highpass", 150),
		filter(ctx, "peaking", 290, 4, 5),
		filter(ctx, "peaking", 500, 2.5, 7),
		filter(ctx, "peaking", 2700, 1.2, 3),
		filter(ctx, "lowpass", 3000),
		filter(ctx, "lowpass", 4200),
	];
	string.connect(bow);
	noise.connect(noiseBand);
	noiseBand.connect(noiseLevel);
	noiseLevel.connect(bow);
	let node: AudioNode = bow;
	for (const stage of body) {
		node.connect(stage);
		node = stage;
	}
	node.connect(output);
	output.connect(destination);

	const hz = new Float32Array(curve.semis.length);
	for (let i = 0; i < hz.length; i++) hz[i] = SA_HZ * Math.pow(2, curve.semis[i] / 12);
	string.frequency.setValueCurveAtTime(hz, at, curve.duration);

	// One unbroken bow: slow start, a gentle uneven swell, soft end.
	const steps = Math.max(8, Math.round(curve.duration * 20));
	const envelope = new Float32Array(steps);
	const phase = Math.random() * 6;
	for (let k = 0; k < steps; k++) {
		const t = (k / (steps - 1)) * curve.duration;
		const edge = Math.min(1, t / 0.16) * Math.min(1, (curve.duration - t) / 0.3);
		envelope[k] =
			Math.max(0, edge) *
			(0.82 + 0.1 * Math.sin(phase + t * 2.1) + 0.06 * Math.sin(phase * 2 + t * 5.3));
	}
	envelope[0] = 0;
	envelope[steps - 1] = 0;
	bow.gain.setValueCurveAtTime(envelope, at, curve.duration);

	string.start(at);
	noise.start(at);
	string.stop(at + curve.duration + 0.05);
	noise.stop(at + curve.duration + 0.05);
	return {
		stop() {
			try {
				string.stop();
				noise.stop();
			} catch {
				// already stopped
			}
		},
	};
}

/** A Sa-Pa-Sa drone under the melody. */
export function playDrone(
	ctx: BaseAudioContext,
	destination: AudioNode,
	at: number,
	duration: number,
): Voice {
	const level = ctx.createGain();
	const lowpass = filter(ctx, "lowpass", 1400);
	level.gain.setValueAtTime(0, at);
	level.gain.linearRampToValueAtTime(0.05, at + 0.6);
	level.gain.setValueAtTime(0.05, at + duration - 0.6);
	level.gain.linearRampToValueAtTime(0, at + duration);
	const strings: [number, number][] = [
		[SA_HZ / 2, 1],
		[SA_HZ * 0.75, 0.7],
		[SA_HZ, 0.6],
		[(SA_HZ / 2) * 1.003, 0.6],
	];
	const oscillators = strings.map(([frequency, gain]) => {
		const osc = ctx.createOscillator();
		const g = ctx.createGain();
		osc.setPeriodicWave(stringWave(ctx));
		osc.frequency.value = frequency;
		g.gain.value = gain;
		osc.connect(g);
		g.connect(lowpass);
		osc.start(at);
		osc.stop(at + duration + 0.05);
		return osc;
	});
	lowpass.connect(level);
	level.connect(destination);
	return {
		stop() {
			for (const osc of oscillators) {
				try {
					osc.stop();
				} catch {
					// already stopped
				}
			}
		},
	};
}
