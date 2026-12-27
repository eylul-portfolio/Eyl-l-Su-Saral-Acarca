const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Canonical, sitemap, robots ve yapılandırılmış veri bu adresi kullanır. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const person = {
  name: "Eylül Su Saral Acarca",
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
    "Başkent Üniversitesi Farmasötik Teknoloji Anabilim Dalı araştırma görevlisi Eylül Su Saral Acarca'nın nanolif, hidrojel ve bakteriyofaj çalışmaları, yayınları ve projeleri.",
};
