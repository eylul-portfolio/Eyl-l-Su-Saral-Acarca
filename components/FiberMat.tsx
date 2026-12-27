/** Elektro-eğrilmiş nanolif ağını andıran, sunucuda bir kez üretilen çizim. */
const W = 1440;
const H = 900;

function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildFibers(count: number) {
  const r = random(41);
  return Array.from({ length: count }, (_, i) => {
    // Lifler fotoğrafın durduğu sağ tarafta yoğunlaşır.
    const cx = W * (0.74 + (r() - 0.5) * 0.62);
    const cy = H * (0.5 + (r() - 0.5) * 0.95);
    const angle = r() * Math.PI;
    const len = 1500 + r() * 400;
    const dx = Math.cos(angle) * len;
    const dy = Math.sin(angle) * len;
    const bend = () => (r() - 0.5) * 760;
    const p = [
      cx - dx, cy - dy,
      cx - dx / 3 + bend(), cy - dy / 3 + bend(),
      cx + dx / 3 + bend(), cy + dy / 3 + bend(),
      cx + dx, cy + dy,
    ].map(Math.round);
    const depth = i / count;
    return {
      d: `M${p[0]} ${p[1]}C${p[2]} ${p[3]} ${p[4]} ${p[5]} ${p[6]} ${p[7]}`,
      width: +(0.5 + r() ** 3 * 4 + depth * 0.8).toFixed(1),
      opacity: +(0.1 + depth * 0.42).toFixed(2),
      delay: +(depth * 1.5).toFixed(2),
    };
  });
}

const fibers = buildFibers(84);

export function FiberMat() {
  return (
    <svg className="mat" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      {fibers.map((f, i) => (
        <path key={i} d={f.d} pathLength={1} strokeWidth={f.width} opacity={f.opacity} style={{ animationDelay: `${f.delay}s` }} />
      ))}
      <path className="mat-thread" pathLength={1} d="M790 930C800 760 1010 640 1040 420S1130 70 1270 90S1420 330 1470 300" />
    </svg>
  );
}
