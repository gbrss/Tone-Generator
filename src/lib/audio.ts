// Lógica compartida por los dos generadores.

export const WAVES = ['sine', 'square', 'sawtooth', 'triangle'] as const;
export type Wave = (typeof WAVES)[number];
export const isWave = (w: string | undefined): w is Wave => (WAVES as readonly string[]).includes(w ?? '');
export const WAVE_NAMES: Record<Wave, string> = {
  sine: 'sinusoidal',
  square: 'cuadrada',
  sawtooth: 'diente de sierra',
  triangle: 'triangular',
};

export const MIN_F = 1;
export const MAX_F = 22000;
export const SLIDER_MAX = 1000;

export const clampFreq = (f: number) => Math.min(MAX_F, Math.max(MIN_F, f));
export const round3 = (f: number) => Math.round(f * 1000) / 1000;
export const formatFreq = (f: number) => String(round3(f));
export const parseFreq = (text: string) => parseFloat(text.replace(',', '.'));
export const sliderToFreq = (p: number) => MIN_F * Math.pow(MAX_F / MIN_F, p / SLIDER_MAX);
export const freqToSlider = (f: number) => (SLIDER_MAX * Math.log(f / MIN_F)) / Math.log(MAX_F / MIN_F);
/** Volumen 0..100 a ganancia (curva cuadrática, más natural al oído). */
export const volumeToGain = (v: number) => Math.pow(v / 100, 2);

export function createAnalyser(ctx: AudioContext): AnalyserNode {
  const a = ctx.createAnalyser();
  a.fftSize = 8192;
  a.smoothingTimeConstant = 0.8;
  a.minDecibels = -100;
  a.maxDecibels = -10;
  return a;
}
