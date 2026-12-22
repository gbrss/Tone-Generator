// Notas musicales en temperamento igual.

export const NOTE_NAMES = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];

// Número MIDI: La4 = 69, Do4 = 60
export const noteToFreq = (note: number, octave: number, a4: number) =>
  a4 * Math.pow(2, ((octave + 1) * 12 + note - 69) / 12);

export function nearestNote(freq: number, a4: number) {
  const exact = 69 + 12 * Math.log2(freq / a4);
  const midi = Math.round(exact);
  return {
    note: ((midi % 12) + 12) % 12,
    octave: Math.floor(midi / 12) - 1,
    cents: Math.round((exact - midi) * 100),
  };
}
