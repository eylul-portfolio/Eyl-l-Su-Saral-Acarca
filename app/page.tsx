import Image from "next/image";
import { FiberMat } from "@/components/FiberMat";
import { WorkMap } from "@/components/WorkMap";
import { person, seo, siteUrl } from "@/lib/site";
import { byKind, type Work } from "@/lib/works";
import photo from "./eylul-su-saral-acarca.jpg";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: person.name,
      inLanguage: "tr-TR",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profil`,
      url: `${siteUrl}/`,
      name: seo.title,
      description: seo.description,
      inLanguage: "tr-TR",
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#kisi` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#kisi`,
      name: person.name,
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

function WorkItem({ work: w }: { work: Work }) {
  return (
    <li id={w.id} className="work">
      <p className="work-year">{w.year}</p>
      <div>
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
        {(w.venue || w.role) && (
          <p className="work-meta">
            {w.venue && <cite lang="en">{w.venue}</cite>}
            {w.detail && <>, <span className="nowrap">{w.detail}</span></>}
            {w.role && <>Görevi: {w.role}</>}
          </p>
        )}
      </div>
    </li>
  );
}

function WorkSection({ id, title, kind, children }: { id: string; title: string; kind: Work["kind"]; children?: React.ReactNode }) {
  return (
    <section id={id} className="works wrap" aria-labelledby={`${id}-baslik`}>
      <h2 id={`${id}-baslik`}>{title}</h2>
      <ol>{byKind(kind).map((w) => <WorkItem key={w.id} work={w} />)}</ol>
      {children}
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
      <header className="hero">
        <FiberMat />
        <nav className="nav wrap" aria-label="Ana menü">
          <a href="#arastirma">Araştırma</a>
          <a href="#yayinlar">Yayınlar</a>
          <a href="#projeler">Projeler</a>
          <a href="#bildiriler">Bildiriler</a>
          <a href="#iletisim">İletişim</a>
        </nav>
        <div className="hero-body wrap">
          <div className="hero-text">
            <h1>Eylül Su <br />Saral Acarca</h1>
            <p className="hero-role">
              {person.title}<br />
              {person.university}, {person.department}
            </p>
          </div>
          <Image
            className="hero-photo"
            src={photo}
            alt="Eylül Su Saral Acarca, Başkent Üniversitesi akademik cübbesiyle"
            sizes="(max-width: 760px) 232px, 340px"
            quality={95}
            preload
          />
        </div>
      </header>

      <main id="icerik">
        <section id="arastirma" className="research wrap" aria-labelledby="arastirma-baslik">
          <div className="research-intro">
            <h2 id="arastirma-baslik">Araştırma</h2>
            <p>
              Eylül Su Saral Acarca, farmasötik teknoloji alanında yeni ilaç taşıyıcı sistemler
              üzerine çalışıyor. Çalışmalarının önemli bir bölümü yara tedavisine odaklanıyor.
              Uzmanlık alanları arasında farmasötik biyoteknoloji, biyofarmasötik ve farmakokinetik de var.
            </p>
          </div>
          <WorkMap />
        </section>

        <WorkSection id="yayinlar" title="Yayınlar" kind="makale">
          <p className="citations">
            Yayınları 2022–2025 arasında <strong>25 atıf</strong> aldı, <span className="nowrap">h-indeksi <strong>3</strong>.</span>{" "}
            <a href={person.portal}>Kaynak: Başkent Üniversitesi Akademik Portal</a>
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
            <p>
              {person.university}<br />{person.department}
            </p>
            <p>
              <a href={person.portal}>Akademik Portal</a><br />
              <a href={person.linkedin}>LinkedIn</a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
