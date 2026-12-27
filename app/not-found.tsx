import Link from "next/link";

export default function NotFound() {
  return (
    <main className="notfound wrap">
      <h1>Bu sayfa bulunamadı</h1>
      <p>Adres değişmiş ya da yanlış yazılmış olabilir.</p>
      <Link href="/">Ana sayfaya dön</Link>
    </main>
  );
}
