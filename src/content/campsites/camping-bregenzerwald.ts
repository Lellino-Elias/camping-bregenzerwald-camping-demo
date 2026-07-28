import type { CampsiteConfig } from "../types";

const IMG = "/campsites/camping-bregenzerwald";

const campingBregenzerwald: CampsiteConfig = {
  name: "Campingpark Bregenzerwald",
  shortName: "Bregenzerwald",
  slug: "camping-bregenzerwald",
  ort: "Doren im Bregenzerwald",
  region: "Vorarlberg",
  brandKind: "Camping & Bistro",
  // see: bewusst weggelassen — der Platz liegt nicht an einem See (in der Nähe fließt ein Fluss,
  // die Quelle nennt aber keine Badelage; keine "am See"-Rahmung).
  regionLong: "Bregenzerwald · Vorarlberg · Österreich",

  // Kein theme-Feld (Original-Palette). Hero immer zentriert.
  heroVariant: "center",

  claim: "Naturnah campen im Herzen des Bregenzerwaldes",
  claimEmphasis: "des Bregenzerwaldes",
  emailDetail: "die Architektur im Stil des alten Bahnhofs",
  intro:
    "An einem geschichtsträchtigen Ort in der Bozenau: Die Architektur greift den Charme des einstigen Bahnhofs auf und fügt sich ruhig in die Natur des Bregenzerwaldes ein — dein Ausgangspunkt zum Wandern und Radfahren.",

  // Kein logo-Feld: das einzige Logo in der Bildbibliothek gehört zu einem fremden Platz.

  statement: {
    text: "Ein Ort mit Geschichte, ruhig eingebettet in die Natur des Bregenzerwaldes.",
    emphasis: "ruhig eingebettet",
  },

  // Bilderarmer Lead (nur 2 belegbare eigene Fotos): die Pillar-Sektion blendet sich ehrlich aus.
  pillars: [],

  usps: ["Strom & Wasser am Platz", "Bistro am Platz", "Gäste-Card inklusive", "Hunde willkommen", "Wandern & Radfahren"],

  trust: {
    heading: "Ein junger Platz mit Geschichte",
    headingEmphasis: "Geschichte",
    intro:
      "An einem historisch bedeutenden Ort in der Bozenau gelegen, greift die Architektur den Charme des einstigen Bahnhofs und wichtigen Umschlagplatzes auf — und schafft so eine harmonische Verbindung mit der Natur des Bregenzerwaldes.",
  },

  awards: [],

  saison: { von: "März", bis: "Anfang Oktober" },

  hero: {
    aerial: { src: `${IMG}/gallery-25df6646f6.webp`, alt: "Flusslandschaft im Bregenzerwald nahe dem Campingpark Bregenzerwald" },
  },

  camping: {
    heading: "Camping in der Bozenau",
    intro:
      "Moderne, in Holz gehaltene Gebäude, ein gepflegter Platz und das Bistro für die Pause zwischendurch — hier findest du Ruhe und alles, was ein entspannter Campingtag braucht.",
    features: [],
  },

  anreise: {
    heading: "Dein Weg in die Bozenau",
    modes: [
      { title: "Mit dem Auto", text: "Über die A14 Rheintalautobahn bis Dornbirn, dann auf der L200 in den Bregenzerwald nach Doren." },
      { title: "Mit der Bahn", text: "Bis Bahnhof Dornbirn oder Bregenz, von dort mit dem Landbus-Regionalverkehr in den Bregenzerwald." },
      { title: "Mit dem Flugzeug", text: "Die Flughäfen Friedrichshafen und Altenrhein liegen rund 45 bis 60 Autominuten entfernt." },
    ],
  },

  // Galerie blendet sich unter 4 Bildern ehrlich aus (bilderarmer Lead).
  galerie: {
    heading: "Eindrücke vom Platz",
    headingEmphasis: "Eindrücke",
    intro: "Weitere Fotos folgen, sobald der Platz in die neue Saison gestartet ist.",
    tag: "März bis Oktober",
    images: [],
  },

  booking: {
    heading: "Sichere dir deinen Stellplatz",
    headingEmphasis: "deinen Stellplatz",
    intro: "Wähle Zeitraum und Personen — das Team vom Campingpark Bregenzerwald meldet sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote: "Platzgebühr pro Nacht (Kat. I/II inkl. Strom & Wasser, Zeltplatz ohne) — Personen extra: Erwachsene € 12,90, Kinder ab € 5; zzgl. Gästetaxe € 2,10 & Umweltbeitrag € 2.",
    highlight: {
      title: "Gäste-Card inklusive",
      text: "Ab drei Nächten zwischen Mai und Oktober kostenlos mit Bergbahnen, Bussen und in die Freibäder.",
    },
    categories: [
      { id: "kat1", label: "Stellplatz Kat. I", perNight: 36, perExtraGuest: 12.9 },
      { id: "kat2", label: "Stellplatz Kat. II", perNight: 32, perExtraGuest: 12.9 },
      { id: "zelt", label: "Zeltplatz", perNight: 15, perExtraGuest: 12.9 },
    ],
  },

  kontakt: {
    coords: { lat: 47.481306, lng: 9.846068 },
    tel: "+43 551694199",
    telHref: "tel:+43551694199",
    mail: "info@camping-bregenzerwald.at",
    adresse: "Bozenau 135 · 6933 Doren · Vorarlberg",
    // coords: bewusst weggelassen — die Quelle nennt keine; Geocoding läuft separat.
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
    { label: "Kontakt", href: "#booking" },
  ],
};

export default campingBregenzerwald;
