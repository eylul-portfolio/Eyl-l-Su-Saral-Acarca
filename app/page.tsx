import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeArt } from "@/components/ThemeArt";
import { lastModified, person, seo, siteUrl } from "@/lib/site";
import { byKind, themes, works, type Work } from "@/lib/works";
import photo from "./eylul-su-saral-acarca.jpg";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: person.name,
      alternateName: person.alternateNames,
      inLanguage: "tr-TR",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profil`,
      url: `${siteUrl}/`,
      name: seo.title,
      description: seo.description,
      inLanguage: "tr-TR",
      dateModified: lastModified,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#kisi` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#kisi`,
      name: person.name,
      alternateName: person.alternateNames,
      givenName: "Eylül Su",
      familyName: "Saral Acarca",
      jobTitle: person.title,
      url: `${siteUrl}/`,
      image: `${siteUrl}${photo.src}`,
      email: `mailto:${person.email}`,
      worksFor: {
        "@type": "CollegeOrUniversity",
        name: person.university,
        url: "https://www.baskent.edu.tr",
        department: { "@type": "Organization", name: person.department },
      },
      knowsAbout: ["Farmasötik teknoloji", "Farmasötik biyoteknoloji", "Biyofarmasötik ve farmakokinetik", "Nanolifler", "Hidrojeller", "Bakteriyofaj"],
      sameAs: [person.portal, person.linkedin],
    },
    ...byKind("makale").map((w) => ({
      "@type": "ScholarlyArticle",
      headline: w.title,
      inLanguage: w.lang,
      datePublished: String(w.year),
      url: `https://doi.org/${w.doi}`,
      sameAs: `https://doi.org/${w.doi}`,
      isPartOf: { "@type": "Periodical", name: w.venue },
      author: w.people.map((name) =>
        name === person.name ? { "@id": `${siteUrl}/#kisi` } : { "@type": "Person", name },
      ),
    })),
  ],
};

const kindLabel = { makale: "Makale", proje: "Proje", bildiri: "Bildiri" };

function WorkItem({ work: w }: { work: Work }) {
  return (
    <li id={w.id} className="work">
      <p className="work-year">{w.year}</p>
      <div className="work-main">
        <h3 lang={w.lang}>
          {w.doi ? <a href={`https://doi.org/${w.doi}`}>{w.title}</a> : w.title}
        </h3>
        <p className="work-people">
          {w.people.map((name, i) => (
            <span key={name}>
              {i > 0 && ", "}
              {name === person.name ? <strong>{name}</strong> : name}
            </span>
          ))}
        </p>
      </div>
      {(w.venue || w.role) && (
        <p className="work-meta">
          {w.venue && <cite lang="en">{w.venue}</cite>}
          {w.detail && <span>{w.detail}</span>}
          {w.role && <>Görevi: {w.role}</>}
        </p>
      )}
    </li>
  );
}

function WorkSection({ id, title, kind, children }: { id: string; title: string; kind: Work["kind"]; children?: React.ReactNode }) {
  return (
    <section id={id} className="works" aria-labelledby={`${id}-baslik`}>
      <div className="wrap">
        <div className="works-head">
          <h2 id={`${id}-baslik`}>{title}</h2>
          {children}
        </div>
        <ol>{byKind(kind).map((w) => <WorkItem key={w.id} work={w} />)}</ol>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a className="skip" href="#icerik">İçeriğe geç</a>
      <SiteHeader />

      <main id="icerik">
        <section id="ust" className="hero wrap" aria-labelledby="isim">
          <div className="hero-text">
            <h1 id="isim">Eylül Su <br />Saral Acarca</h1>
            <p className="hero-role">
              <strong>{person.title}</strong><br />
              {person.university}, {person.department}
            </p>
            <div className="hero-actions">
              <a className="button" href="#yayinlar">Yayınları gör</a>
              <a className="button button-quiet" href={`mailto:${person.email}`}>E-posta gönder</a>
            </div>
          </div>
          <Image
            className="hero-photo"
            src={photo}
            alt="Eylül Su Saral Acarca, Başkent Üniversitesi akademik cübbesiyle"
            sizes="(max-width: 760px) 280px, 374px"
            quality={95}
            preload
          />
        </section>

        <section id="arastirma" className="research" aria-labelledby="arastirma-baslik">
          <div className="research-intro">
            <div className="wrap">
              <h2 id="arastirma-baslik">Araştırma</h2>
              <p>
                Eylül Su Saral Acarca, farmasötik teknoloji alanında yeni ilaç taşıyıcı sistemler
                üzerine çalışıyor. Çalışmalarının önemli bir bölümü yara tedavisine odaklanıyor.
                Uzmanlık alanları arasında farmasötik biyoteknoloji, biyofarmasötik ve farmakokinetik de var.
              </p>
            </div>
          </div>
          <ul className="themes wrap">
            {themes.map((t) => (
              <li key={t.id} className="theme">
                <ThemeArt id={t.id} />
                <h3>{t.label}</h3>
                <p className="theme-text">{t.text}</p>
                <ul className="theme-works">
                  {works.filter((w) => w.themes.includes(t.id)).map((w) => (
                    <li key={w.id}>
                      <a href={`#${w.id}`}>
                        {w.short}
                        <small>{kindLabel[w.kind]}, {w.year}</small>
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <WorkSection id="yayinlar" title="Yayınlar" kind="makale">
          <p className="citations">
            2022–2025 arasında <strong>25 atıf</strong>, <span className="nowrap">h-indeksi <strong>3</strong>.</span>{" "}
            <a href={person.portal}>Kaynak: Akademik Portal</a>
          </p>
        </WorkSection>
        <WorkSection id="projeler" title="Projeler" kind="proje" />
        <WorkSection id="bildiriler" title="Bildiriler" kind="bildiri" />
      </main>

      <footer id="iletisim" className="contact">
        <div className="wrap">
          <h2>İletişim</h2>
          <a className="contact-mail" href={`mailto:${person.email}`}>{person.email}</a>
          <div className="contact-rows">
            <p>{person.university}<br />{person.department}</p>
            <p className="contact-links">
              <a href={person.portal}>Akademik Portal</a>
              <a href={person.linkedin}>LinkedIn</a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
