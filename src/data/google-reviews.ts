/**
 * Echte Google-Bewertungen von EL Fix Mobile (Google Maps, Profil
 * "Handy Reparatur Wien I Express Service | EL Fix Mobile").
 *
 * Abgeschrieben am 2026-11-30, sortiert nach "Neueste". Texte im
 * Originalwortlaut und in der Originalsprache, nur gekürzt (dann mit
 * "…" markiert) oder um angehängte Emoji bereinigt. Google zeigt nur
 * relative Zeitangaben ("vor 2 Monaten"), `date` ist daraus auf den
 * Monat zurückgerechnet.
 *
 * Gesamtwertung steht in SITE.rating (src/lib/seo.ts). Beim nächsten
 * Abgleich beides zusammen aktualisieren.
 */

export interface GoogleReview {
  name: string;
  text: string;
  /** YYYY-MM-DD, aus der relativen Google-Angabe zurückgerechnet */
  date: string;
  rating: 5;
}

export const GOOGLE_REVIEWS_CHECKED_AT = "2026-11-30";

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Daria Syrotiuk",
    rating: 5,
    date: "2026-11-25",
    text: "Ohne Übertreibung: Dies ist der beste Service, den ich je erlebt habe. … Keine aufgedrängten Leistungen, keine überhöhten Kosten, nur Kompetenz, Anstand und der aufrichtige Wunsch, das Problem des Kunden zu lösen.",
  },
  {
    name: "Oliver Perrett",
    rating: 5,
    date: "2026-11-23",
    text: "Great service through WhatsApp answering any questions I had for my iPhone repair. New back glass, battery and charging port for a competitive price. At the store very clear communication and very friendly let alone a rapid turn-around.",
  },
  {
    name: "Sarah Kofler",
    rating: 5,
    date: "2026-11-23",
    text: "Wir waren super zufrieden mit der Handy Reparatur! Iphone11 und Iphone12 Pro Max Batterie, Bildschirm, Ladeport und Microchip wurde ausgetauscht und alles funktioniert einwandfrei!",
  },
  {
    name: "Aaron Lubiano",
    rating: 5,
    date: "2026-11-09",
    text: "I had a damaged display that completely left my phone useless. The shop owner was friendly and swift with the repair (20mins for diagnostic and 30mins for the repair itself). … the owner was nice enough to offer me a display protector right after the service! Thank you very much!!",
  },
  {
    name: "Isabell Norwitsch",
    rating: 5,
    date: "2026-10-30",
    text: "Mir ist am Morgen mein IPhone 16 pro auf den Fliesenboden gefallen und die ganze Rückseite ist Zersprungen und sie haben es einfach am selben Tag noch repariert innerhalb von einer Stunde. Es ist wie neu geworden.",
  },
  {
    name: "Карина Дудкина",
    rating: 5,
    date: "2026-09-30",
    text: "Ich bin mit der Arbeit dieser Firma sehr zufrieden. Ich habe hier bereits den Bildschirm meines Laptops, das Display meines Tablets sowie mein Handy reparieren lassen. Die Arbeiten wurden jedes Mal sehr professionell und zuverlässig ausgeführt. Die Geräte funktionieren auch lange nach der Reparatur einwandfrei.",
  },
  {
    name: "Alahattin Cengel",
    rating: 5,
    date: "2026-08-30",
    text: "Das Display meines Handys war kaputt. Ich habe angerufen und erklärt, dass ich das Gerät dringend benötige. Mein Handy wurde schnell und äußerst professionell repariert. … Das Team ist sehr freundlich und kompetent. Ich habe einen ausgezeichneten Service erhalten und das Preis-Leistungs-Verhältnis ist absolut fair.",
  },
  {
    name: "Maja Dukić",
    rating: 5,
    date: "2026-09-30",
    text: "Profi, schnell, sehr freundlich und Preis ist korekt!! immer wieder zum empfehlen!!",
  },
];
