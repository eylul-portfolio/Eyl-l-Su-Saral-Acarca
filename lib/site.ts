const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Canonical, sitemap, robots ve yapılandırılmış veri bu adresi kullanır. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const person = {
  name: "Eylül Su Saral Acarca",
  /** Aramalarda kullanılan diğer yazımlar; yapılandırılmış veride alternateName olur. */
  alternateNames: ["Eylül Su Saral", "Eylul Su Saral Acarca", "Eylul Su Saral"],
  title: "Araştırma Görevlisi",
  department: "Farmasötik Teknoloji Anabilim Dalı",
  university: "Başkent Üniversitesi",
  email: "esusacarca@baskent.edu.tr",
  portal: "https://akademik.baskent.edu.tr/esusacarca",
  linkedin:
    "https://www.linkedin.com/in/eyl%C3%BCl-su-saral-acarca-8657961b2/",
};

export const seo = {
  title: "Eylül Su Saral Acarca | Farmasötik Teknoloji Araştırmacısı",
  description:
    "Eylül Su Saral Acarca'nın kişisel web sitesi. Başkent Üniversitesi Farmasötik Teknoloji Anabilim Dalı araştırma görevlisinin yayınları, projeleri ve bildirileri.",
};

/** İçerik değiştiğinde güncelleyin; sitemap ve yapılandırılmış veri kullanır. */
export const lastModified = "2026-12-30";
