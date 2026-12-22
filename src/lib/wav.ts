// Genera un archivo WAV (PCM 16 bits) renderizando el audio fuera de línea.

const SAMPLE_RATE = 48000;
const FADE = 0.015; // fundido de entrada y salida, para evitar "clics"

export async function downloadWav(
  filename: string,
  seconds: number,
  channels: 1 | 2,
  build: (ctx: OfflineAudioContext, out: AudioNode) => void,
): Promise<void> {
  const ctx = new OfflineAudioContext(channels, Math.round(SAMPLE_RATE * seconds), SAMPLE_RATE);
  const fade = ctx.createGain();
  fade.gain.setValueAtTime(0, 0);
  fade.gain.linearRampToValueAtTime(1, FADE);
  fade.gain.setValueAtTime(1, seconds - FADE);
  fade.gain.linearRampToValueAtTime(0, seconds);
  fade.connect(ctx.destination);
  build(ctx, fade);
  const url = URL.createObjectURL(encodeWav(await ctx.startRendering()));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

function encodeWav(buffer: AudioBuffer): Blob {
  const channels = buffer.numberOfChannels;
  const dataSize = buffer.length * channels * 2;
  const view = new DataView(new ArrayBuffer(44 + dataSize));
  const text = (at: number, s: string) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  text(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  text(8, 'WAVE');
  text(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * channels * 2, true);
  view.setUint16(32, channels * 2, true);
  view.setUint16(34, 16, true);
  text(36, 'data');
  view.setUint32(40, dataSize, true);
  const data = Array.from({ length: channels }, (_, c) => buffer.getChannelData(c));
  let at = 44;
  for (let i = 0; i < buffer.length; i++) {
    for (let c = 0; c < channels; c++, at += 2) {
      view.setInt16(at, Math.max(-1, Math.min(1, data[c][i])) * 0x7fff, true);
    }
  }
  return new Blob([view], { type: 'audio/wav' });
}
