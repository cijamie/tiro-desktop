// The same tokens as tokens.css, for code that paints on a canvas (the overlay). Loaded before the overlay's
// scripts; sidecar/test/theme.test.mjs checks both files agree. Colours as hex, and as [r, g, b] in .rgb.
(() => {
  const hex = {
    bg: '#000000', panel: '#101010', raise: '#161616', line: '#2a2a2a', line2: '#4a4a4a',
    text: '#ffffff', muted: '#969696', dim: '#b4b4b4',
    acc: '#ffffff', accInk: '#000000', new: '#ff4a3d', ok: '#34d399', warn: '#ffb84d', bad: '#ff6b5e',
  };
  const rgb = Object.fromEntries(Object.entries(hex).map(([k, h]) => [k, [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))]));
  const theme = {
    ...hex, rgb, wave: hex.ok, r: 10,
    mono: 'ui-monospace, "SF Mono", SFMono-Regular, "JetBrains Mono", Menlo, Consolas, monospace',
    sans: 'Inter, "Segoe UI", system-ui, sans-serif',
    rgba: (name, a) => `rgba(${rgb[name].join(',')},${a})`,
  };
  // The Tiro figure's five levels, dark to bright: the background, then the accent over it at 25%, 50% and 80% (what
  // rgba(255, 255, 255, .5) looks like on --bg), then the accent itself. Greys only.
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  theme.sprite = [rgb.bg, mix(rgb.bg, rgb.acc, 0.25), mix(rgb.bg, rgb.acc, 0.5), mix(rgb.bg, rgb.acc, 0.8), rgb.acc];
  if (typeof window !== 'undefined') window.TiroTheme = theme;
  if (typeof module !== 'undefined') module.exports = theme;
})();
