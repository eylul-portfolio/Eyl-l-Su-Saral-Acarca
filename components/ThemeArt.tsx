import type { ThemeId } from "@/lib/works";

const nodes = [[58, 30], [122, 26], [184, 30], [64, 66], [126, 68], [186, 68], [62, 104], [124, 102], [186, 102]];

/** Her araştırma konusunun yapısını gösteren küçük çizimler. */
const art: Record<ThemeId, React.ReactNode> = {
  // Rastgele yönlenmiş, üst üste binen lifler
  nanolif: (
    <>
      <path d="M0 92C60 70 150 96 240 40M0 34C70 52 160 8 240 28M18 120C50 70 90 40 128 0M84 120C110 76 170 50 214 0M0 64C80 58 150 78 240 84M40 0C70 50 100 86 158 120M150 0C164 44 196 84 240 108" />
      <path className="accent" d="M0 108C60 112 88 20 146 44S206 72 240 56" />
    </>
  ),
  // İkozahedral baş, kuyruk ve kuyruk lifleri
  faj: (
    <>
      <path d="M120 4l26 15v28l-26 15-26-15V19zM120 4l-16 34h32zM94 19l10 19-10 9M146 19l-10 19 10 9M104 38l16 24 16-24" />
      <path d="M112 66h16M114 66v28M126 66v28M114 73h12M114 80h12M114 87h12M108 94h24" />
      <path className="accent" d="M110 94L88 76 70 116M130 94l22-18 18 40M114 94l-14-10-8 32M126 94l14-10 8 32" />
    </>
  ),
  // Çapraz bağlı polimer ağı
  jel: (
    <>
      <path d="M0 28C24 14 34 40 58 30S96 8 122 26s40 18 62 4 34-14 56-4M0 66c20 14 40-12 64 0s36 18 62 2 42-12 60 0 34 10 54-4M0 102c26-14 38 10 62 2s38-18 62-2 40 12 62 0 36-10 54 2M58 30c-10 14 14 22 6 36s-12 24-2 38M122 26c12 14-6 28 4 42s-10 22-2 34M184 30c-12 12 10 24 2 38s8 22 0 34" />
      <g className="accent dot">
        {nodes.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />)}
      </g>
    </>
  ),
  // Mukozaya yerleşen katmanlı film
  bukkal: (
    <>
      <path d="M20 84l82-32 118 24-82 34zM20 84v6l118 26 82-34v-6" />
      <path className="accent film" d="M38 38l72-28 92 18-72 30zM38 38v5l92 20 72-30v-5" />
    </>
  ),
};

export function ThemeArt({ id }: { id: ThemeId }) {
  return <svg className="theme-art" viewBox="0 0 240 120" aria-hidden="true">{art[id]}</svg>;
}
