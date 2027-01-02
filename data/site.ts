import { Factory, HardHat, Mail, MapPin, Phone, Truck, Wrench } from "lucide-react";

export const site = {
    name: "HIM - Schneider",
    tagline: "Hamburger Industrie- und Montageservice",
    phone: "+49 40 12345678",
    email: "t.schneider@him-schneider.de",
    city: "Großraum Hamburg",
    logoAlt: "HIM Schneider – Hamburger Industrie- und Montageservice",
};

// Legal details for Impressum and Datenschutz: the single place to fill in once
// the client confirms them. The bracketed placeholder values keep the
// `launch-ready` CI job red. Set `vatId` / `commercialRegister` to `null` if the client has none; the
// matching Impressum section is then hidden.
export const legal: {
    owner: string;
    street: string;
    postalCity: string;
    vatId: string | null;
    commercialRegister: string | null;
} = {
    owner: "[PLACEHOLDER: Vollständiger Name des Anbieters]",
    street: "[PLACEHOLDER: Straße und Hausnummer]",
    postalCity: "[PLACEHOLDER: PLZ und Ort]",
    vatId: "[PLACEHOLDER: Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG]",
    commercialRegister: "[PLACEHOLDER: Registergericht und Registernummer]",
};

export const siteUrl = "https://him-schneider.de";

// Master switch for search engines. Keep `false` until launch; flip to `true`
// on go-live. Drives the `noindex` meta tag in `app/layout.tsx`. robots.txt
// stays open on purpose, otherwise crawlers would never see the noindex.
export const allowIndexing = false;

export const siteDescription =
    "Technische Reinigung, Zuarbeit im Maschinenbau und Transportarbeiten auf Werften im Großraum Hamburg.";

export const siteTitle = "HIM - Schneider | Hamburger Industrie- und Montageservice";

export const navigation = {
    items: [
        { label: "Leistungen", href: "/#leistungen" },
        { label: "Über uns", href: "/#ueber-uns" },
        { label: "Galerie", href: "/#referenzen" },
        { label: "FAQ", href: "/#faq" },
        { label: "Kontakt", href: "/#kontakt" },
    ],
    cta: "Anfrage senden",
    menuLabel: "Menü öffnen",
};

export const footerLinks = [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
];

export const hero = {
    badge: "Großraum Hamburg · Vor Ort",
    title: "Industrie- und Montageservice",
    titleHighlight: "für den Großraum Hamburg",
    text: "Technische Reinigung, Zuarbeit im Maschinenbau und Transportarbeiten auf Werften — zuverlässig, flexibel und direkt vor Ort.",
    primaryCta: "Jetzt Kontakt aufnehmen",
    secondaryCta: "Leistungen ansehen",
    metrics: [
        { label: "Selbstständig seit", value: "2024" },
        { label: "Region", value: "Hamburg" },
        { label: "Einsatz", value: "Vor Ort" },
    ],
};

export const benefits = [
    "Einsätze vor Ort in Hamburg und Umgebung",
    "Erfahrung auf Werften und in der Industrie",
    "Flexible Zuarbeit im Maschinenbau",
    "Zuverlässige Transport- und Montagearbeiten",
];

export const intro = {
    eyebrow: "Über uns",
    title: "Geschäftsführung mit Industrie-Know-how",
    text: "HIM steht für Hamburger Industrie- und Montageservice — selbstständig geführt seit März 2024. Wir unterstützen Werften, Industriebetriebe und Montageprojekte im Großraum Hamburg mit praxisnahen Dienstleistungen direkt vor Ort.",
    highlights: [
        "Selbstständiger Geschäftsführer seit März 2024",
        "Schwerpunkt Werften und Industrie",
        "Technische Reinigung und Montagearbeiten",
        "Transport und Zuarbeit im Maschinenbau",
    ],
};

export const servicesSection = {
    eyebrow: "Leistungen",
    title: "Drei Kernbereiche, klar strukturiert",
    text: "Technische Reinigung, Maschinenbau-Zuarbeit und Transportarbeiten auf Werften — alles aus einer Hand, flexibel und vor Ort im Großraum Hamburg.",
};

export const services = [
    {
        title: "Technische Reinigung",
        text: "Professionelle Reinigung in industriellen und technischen Umgebungen — für Werften, Produktionshallen und Montagebereiche.",
        icon: Factory,
    },
    {
        title: "Zuarbeit Maschinenbau",
        text: "Unterstützung im Maschinenbau — Montage, Zuarbeit und technische Hilfeleistungen für laufende Projekte und Engpass-Situationen.",
        icon: Wrench,
    },
    {
        title: "Transport auf Werften",
        text: "Transportarbeiten direkt auf Werften — Material, Bauteile und Ausrüstung sicher und termingerecht bewegen.",
        icon: Truck,
    },
];

export const imageTextSection = {
    eyebrow: "Einsatzgebiet",
    title: "Vor Ort im Großraum Hamburg",
    text: "Ob Werft, Industriehalle oder Montageprojekt — wir arbeiten dort, wo Sie uns brauchen. Vor Ort im Großraum Hamburg, flexibel und zuverlässig.",
    paragraphs: [
        "Werften stellen besondere Anforderungen: enge Termine, wechselnde Einsatzorte und enge Abstimmung mit anderen Gewerken.",
        "HIM bringt die nötige Erfahrung mit und unterstützt Sie dort, wo Kapazitäten oder Spezialwissen fehlen.",
    ],
    cta: "Mehr erfahren",
};

export const trustSection = {
    eyebrow: "Warum HIM",
    title: "Verlässlich, flexibel, vor Ort",
    text: "Als selbstständiger Geschäftsführer kenne ich die Anforderungen von Werften und Industriebetrieben aus der Praxis — und liefere, wenn es darauf ankommt.",
    items: [
        { title: "Erfahrung auf Werften", icon: HardHat },
        { title: "Schnelle Erreichbarkeit", icon: Phone },
        { title: "Einsätze im Großraum Hamburg", icon: MapPin },
        { title: "Direkter Ansprechpartner", icon: Mail },
    ],
};

export const gallerySection = {
    eyebrow: "Einsatzumfeld",
    title: "Wo wir arbeiten",
    text: "Werften, Produktionshallen und Montagebereiche: typische Umgebungen unserer Einsätze im Großraum Hamburg (Symbolbilder).",
    count: 6,
};

export const faqSection = {
    eyebrow: "FAQ",
    title: "Häufige Fragen",
    text: "Antworten auf typische Fragen zu Einsätzen, Leistungen und Anfragen.",
};

export const faqs = [
    {
        q: "In welchem Gebiet sind Sie tätig?",
        a: "Wir arbeiten im Großraum Hamburg und Umgebung — vor Ort auf Werften, in Industriebetrieben und bei Montageprojekten.",
    },
    {
        q: "Welche Leistungen bieten Sie an?",
        a: "Unser Angebot umfasst technische Reinigung, Zuarbeit im Maschinenbau sowie Transportarbeiten auf Werften.",
    },
    {
        q: "Kann ich kurzfristig anfragen?",
        a: "Ja, je nach Verfügbarkeit sind auch kurzfristige Einsätze möglich. Kontaktieren Sie uns telefonisch oder über das Formular.",
    },
    {
        q: "Arbeiten Sie direkt vor Ort?",
        a: "Ja, alle Leistungen werden vor Ort ausgeführt — auf der Werft, in der Halle oder am Montageort.",
    },
];

export const ctaSection = {
    eyebrow: "Anfrage",
    title: "Kapazität oder Unterstützung gesucht?",
    text: "Ob Reinigung, Maschinenbau-Zuarbeit oder Transport auf der Werft — sprechen Sie uns an für ein unverbindliches Gespräch.",
    cta: "Angebot anfragen",
};

export const contactSection = {
    eyebrow: "Kontakt",
    title: "Direkt anfragen",
    text: "Beschreiben Sie kurz Ihr Vorhaben — wir melden uns zeitnah mit einer Rückmeldung.",
    formLabels: {
        name: "Name",
        email: "E-Mail",
        phone: "Telefon",
        message: "Nachricht",
        submit: "Nachricht senden",
    },
    privacyNote: "Ihre Angaben verwenden wir nur zur Bearbeitung Ihrer Anfrage. Mehr dazu in unserer",
    privacyLinkLabel: "Datenschutzerklärung",
};
