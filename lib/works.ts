export type ThemeId = "nanolif" | "faj" | "jel" | "bukkal";

export const themes: { id: ThemeId; label: string; text: string }[] = [
  {
    id: "nanolif",
    label: "Nanolifler",
    text: "Etkin maddeyi taşıyan, çok ince liflerden oluşan şerit, doku iskelesi ve yara örtüleri.",
  },
  {
    id: "faj",
    label: "Bakteriyofajlar",
    text: "Bakterileri hedef alan virüslerin yara tedavisine uygun formülasyonlara yerleştirilmesi.",
  },
  {
    id: "jel",
    label: "Jeller",
    text: "Hidrojeller ve uygulandığı yerde jelleşen in-situ sistemler.",
  },
  {
    id: "bukkal",
    label: "Bukkal sistemler",
    text: "İlacı yanak içi mukozasından vermek için geliştirilen film ve şeritler.",
  },
];

export type Work = {
  id: string;
  kind: "makale" | "proje" | "bildiri";
  short: string;
  title: string;
  lang: "tr" | "en";
  year: number;
  themes: ThemeId[];
  people: string[];
  venue?: string;
  detail?: string;
  role?: string;
  doi?: string;
};

const ME = "Eylül Su Saral Acarca";

export const works: Work[] = [
  {
    id: "faj-tedavisi-derleme",
    kind: "makale",
    short: "Faj tedavisinde güncel gelişmeler",
    title: "Recent advances in phage therapy for pharmaceutical applications",
    lang: "en",
    year: 2023,
    themes: ["faj"],
    people: [ME, "Eylül Evran", "Emine Kübra Tayyarcan", "Sibel İlbasmış Tamer", "Serdar Tort", "İsmail Hakkı Boyacı", "Füsun Acartürk"],
    venue: "Journal of Drug Delivery Science and Technology",
    detail: "Cilt 90, 105155. SCI-Expanded",
    doi: "10.1016/j.jddst.2023.105155",
  },
  {
    id: "sertralin-nanolif-serit",
    kind: "makale",
    short: "Sertralin içeren nanolif şerit",
    title: "Development and Characterization of Nanofiber Strip Containing Sertraline for Buccal Application",
    lang: "en",
    year: 2023,
    themes: ["nanolif", "bukkal"],
    people: ["Kutsal Özcan", "Sibel İlbasmış Tamer", ME],
    venue: "FABAD Journal of Pharmaceutical Sciences",
    detail: "Cilt 48. Scopus",
    doi: "10.55262/fabadeczacilik.1313014",
  },
  {
    id: "nisasta-bakir-rutin",
    kind: "makale",
    short: "Nişasta-bakır ve rutinli doku iskelesi",
    title: "Fabrication and characterization of starch-copper nanoparticles/rutin nanofiber hybrid scaffold",
    lang: "en",
    year: 2022,
    themes: ["nanolif"],
    people: ["Sibel İlbasmış Tamer", ME, "Serdar Tort", "Çiğdem Yücel", "Uğur Tamer", "Füsun Acartürk"],
    venue: "Journal of Drug Delivery Science and Technology",
    detail: "Cilt 72, 103401. SCI-Expanded",
    doi: "10.1016/j.jddst.2022.103401",
  },
  {
    id: "vankomisin-in-situ-jel",
    kind: "proje",
    short: "Vankomisin içeren in-situ jel",
    title: "Pediyatrik Rinosinüzit Tedavisinde Vankomisin HCl İçeren İn-situ Jel Formülasyonlarının Geliştirilmesi ve İn-vitro Değerlendirilmesi",
    lang: "tr",
    year: 2025,
    themes: ["jel"],
    role: "Danışman",
    people: [ME, "İdil Demircan"],
  },
  {
    id: "faj-mupirosin-yara-ortusu",
    kind: "proje",
    short: "Faj ve mupirosinli yara örtüsü",
    title: "Yatak Yaralarının Tedavisinde Kullanılmak Üzere Bakteriyofaj ve Mupirosin İçeren Nanolif Yara Örtülerinin Geliştirilmesi ve İn Vitro/İn Vivo Etkinliğinin Değerlendirilmesi",
    lang: "tr",
    year: 2024,
    themes: ["nanolif", "faj"],
    role: "Araştırmacı",
    people: ["Sibel İlbasmış Tamer", "İsmail Hakkı Boyacı", "Mürşide Ayşe Demirel", "Saadet Özen Akarca Dizakar", "Kutsal Özcan", ME, "Kübra Tayyarcan", "Banu Sezer", "Eylül Evran"],
  },
  {
    id: "faj-nanolif",
    kind: "proje",
    short: "Yara tedavisi için fajlı nanolif",
    title: "Yara Tedavisinde Bakteriyofaj İçeren Nanolif Formülasyonların Geliştirilmesi",
    lang: "tr",
    year: 2023,
    themes: ["nanolif", "faj"],
    role: "Araştırmacı",
    people: [ME, "Sibel İlbasmış Tamer"],
  },
  {
    id: "faj-hidrojel-hayvan",
    kind: "proje",
    short: "Hayvan yaraları için fajlı hidrojel",
    title: "Hayvanların Yara Tedavisinde Bakteriyofaj İçeren Hidrojel Formülasyonların Geliştirilmesi",
    lang: "tr",
    year: 2022,
    themes: ["faj", "jel"],
    role: "Araştırmacı",
    people: [ME, "Sibel İlbasmış Tamer"],
  },
  {
    id: "faj-hidrojel-bildiri",
    kind: "bildiri",
    short: "Fajlı hidrojellerin in vitro incelemesi",
    title: "Preparation of Bacteriophages Containing Hydrogels and In Vitro Evaluations",
    lang: "en",
    year: 2024,
    themes: ["faj", "jel"],
    people: [ME, "Emine Kübra Tayyarcan"],
    venue: "International Pharmaceutical Technology Symposium",
  },
  {
    id: "tamoksifen-bukkal-film",
    kind: "bildiri",
    short: "Tamoksifen içeren bukkal film",
    title: "Development and Characterization of Mucoadhesive Buccal Film Formulations Containing Tamoxifen",
    lang: "en",
    year: 2023,
    themes: ["bukkal"],
    people: ["Yağmuz Karaman", ME],
    venue: "33rd International Symposium on Pharmaceutical and Biomedical Analysis",
  },
  {
    id: "rutin-bakir-nanolif",
    kind: "bildiri",
    short: "Rutin ve bakır nanopartiküllü nanolif",
    title: "Development and characterization of electrospun nanofibers containing rutin and copper nanoparticles",
    lang: "en",
    year: 2021,
    themes: ["nanolif"],
    people: [ME, "Sibel İlbasmış Tamer"],
    venue: "3rd International Gazi Pharma Symposium Series",
  },
];

export const byKind = (kind: Work["kind"]) => works.filter((w) => w.kind === kind);
