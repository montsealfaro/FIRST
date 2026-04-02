const palettes = [
  ['#ff2a6d', '#05d9e8', '#d1f7ff'],
  ['#7f00ff', '#00c6ff', '#f0f'],
  ['#ff512f', '#dd2476', '#ffb347'],
  ['#00f5a0', '#00d9f5', '#a100ff']
];

let paletteIndex = 0;
let interval = null;
let bpm = 120;

function startInterval() {
  const beatMs = (60 / bpm) * 1000 * 4;

  interval = setInterval(() => {
    const root = document.documentElement;
    const [c1, c2, c3] = palettes[paletteIndex];

    root.style.setProperty('--c1', c1);
    root.style.setProperty('--c2', c2);
    root.style.setProperty('--c3', c3);

    paletteIndex = (paletteIndex + 1) % palettes.length;
  }, beatMs);
}

export function startClubMode() {
  if (interval) return;
  startInterval();
}

export function stopClubMode() {
  clearInterval(interval);
  interval = null;
}

export function setBPM(newBpm) {
  bpm = newBpm;

  if (interval) {
    clearInterval(interval);
    startInterval();
  }
}
