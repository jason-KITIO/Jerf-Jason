import { REACH } from "@/lib/contact";
import type { Dict } from "./types";

/** Deutsch: vollständige zweite Sprache (unter /de/). */
export const de: Dict = {
  locale: "de",
  htmlLang: "de",
  ogLocale: "de_DE",
  siteName: "jerf & jason",
  brand: {
    tagline: "Odoo, Websites und lokale KI für KMU.",
    description:
      "jerf & jason führt Odoo für KMU in Douala ein, die Verkauf und Lager heute mit Excel und WhatsApp steuern. Danach: Website und Open-Source-KI, die bei Ihnen läuft.",
    odooNote:
      "Odoo ist eine Marke der Odoo S.A. jerf & jason ist kein offizieller Odoo-Partner und arbeitet unabhängig.",
  },
  contact: {
    bookingUrl: "https://calendly.com/jason_kitio/30min",
    bookingLive: true,
    places: "Douala, Kamerun · Sinzheim, Deutschland",
  },
  a11y: {
    skip: "Zum Inhalt springen",
    nav: "Hauptnavigation",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    home: "jerf & jason, Startseite",
    newTab: "(öffnet in neuem Tab)",
    confirmTag: "Muss vor dem Livegang von den Gründern bestätigt werden",
    language: "Sprache",
    footerNav: "Seitenübersicht",
  },
  nav: {
    links: [
      { label: "Odoo", page: "odoo" },
      { label: "Websites", page: "web" },
      { label: "Lokale KI", page: "ki" },
      { label: "Über uns", page: "about" },
    ],
    cta: "Gespräch buchen",
  },
  footer: {
    ctaTitle: {
      strong: "Sprechen wir über Ihren Verkauf und Ihr Lager.",
      muted: "30 Minuten, kostenlos.",
    },
    ctaBody:
      "Sie zeigen uns, wie Sie heute arbeiten. Wir sagen Ihnen offen, ob Odoo hilft und womit Sie anfangen sollten.",
    services: "Angebote",
    company: "Agentur",
    legal: "Rechtliches",
    contact: "Kontakt",
    languageLabel: "Sprache der Website",
    copyright: "jerf & jason",
  },
  labels: {
    bookCall: "Kostenloses Gespräch buchen",
    bookCallShort: "Gespräch buchen",
    bookCallTiny: "Termin",
    howWeWork: "So arbeiten wir",
    learnMore: "Mehr erfahren",
    priceOnQuote: "Festpreis nach Analyse",
    writeEmail: "E-Mail schreiben",
    writeWhatsapp: "Auf WhatsApp schreiben",
    photoSoon: "Foto folgt",
    backHome: "Zur Startseite",
    notFoundTitle: "Diese Seite gibt es nicht.",
    notFoundBody:
      "Vielleicht ist der Link veraltet. Von der Startseite aus finden Sie alles Weitere.",
  },
  visual: {
    demo: {
      title: "Probieren Sie es aus: Auftrag erfassen",
      chatTitle: "Kundennachrichten",
      systemTitle: "Ihr Laden in Odoo",
      turns: [
        {
          from: "Baustelle Bonamoussadi",
          text: "Guten Tag, ich brauche 20 Sack Zement.",
          action: "Auftrag erfassen",
          reply: "Notiert: 20 Sack, wird geliefert.",
          result: "Bestand aktualisiert. Zement liegt unter dem Mindestbestand: Warnung.",
        },
        {
          from: "Tischlerei Beispiel",
          text: "40 Stäbe Betonstahl 10 mm, bitte.",
          action: "Auftrag erfassen",
          reply: "Notiert: 40 Stäbe.",
          result: "Auftrag, Bestand und Tagesumsatz sind zusammen aktuell.",
        },
        {
          from: "Firma Beispiel",
          text: "Haben Sie 15 Sack Zement?",
          action: "Bestand prüfen",
          reply: "Es sind noch 12 da. Soll ich sie zurücklegen?",
          result: "12 Sack verfügbar, 15 gefragt. Sie wissen es, bevor Sie zusagen.",
        },
      ],
      hint: "Drei Nachrichten warten auf eine Antwort.",
      again: "Noch einmal",
      done: "Drei Nachrichten bearbeitet, ohne im Lager zu zählen.",
      unit: ["Sack", "Stäbe", "Bleche", "Eimer"],
      threshold: "Minimum",
      lastOrder: "Letzter Auftrag",
    },
    pains: {
      sheet: "In der Tabelle",
      shelf: "Im Lager",
      group: "Gruppe Aufträge",
      unread: "43 ungelesene Nachrichten",
      lost: "20 Sack für morgen früh, geht das?",
      files: ["lager_final.xlsx", "lager_final_v3.xlsx", "lager_RICHTIG.xlsx"],
    },
    views: {
      invoice: "Rechnung",
      qty: "Menge",
      total: "Summe",
      from: "Aus dem Auftrag erstellt",
      due: "Offen",
      exportTitle: "Meine Daten exportieren",
      exportFiles: ["artikel.csv", "kunden.csv", "auftraege.csv", "rechnungen.csv"],
      exportAction: "Herunterladen",
    },
    ask: {
      file: "lieferantenvertrag.pdf",
      question: "Welche Zahlungsfrist gilt?",
      answer: "30 Tage nach Erhalt der Rechnung.",
      source: "Quelle: Seite 4, Artikel 7",
      offline: "Ohne Internet",
    },
    localTime: "Ortszeit",
    sample: "Beispiel · fiktive Daten",
    before: "Vorher",
    after: "Nachher · Odoo",
    fileName: "lager_final_v3.xlsx",
    chat: "Haben wir noch Zement? Der Kunde will 20 Sack",
    chatTime: "09:42",
    alerts: "2 Lagerwarnungen",
    salesToday: "Umsatz heute",
    orders: "Aufträge",
    toDeliver: "Zu liefern",
    lowStock: "Niedriger Bestand",
    lowStockValue: "2 Artikel",
    article: "Artikel",
    stock: "Bestand",
    sold: "Verkauft",
    source: "Quelle",
    inStock: "Auf Lager",
    status: "Status",
    order: "Auftrag",
    customer: "Kunde",
    company: "Baustoffhandel Beispiel",
    shop: "Laden",
    whatsapp: "WhatsApp",
    bags: "Sack",
    buckets: "Eimer",
    products: ["Zement 50 kg", "Betonstahl 10 mm", "Trapezblech 3 m", "Farbe 20 L"],
    menu: ["Verkauf", "Lager", "Rechnungen", "Kunden"],
    shortcuts: "Schnellzugriff",
    shortcutItems: ["WhatsApp-Aufträge", "Nachbestellung"],
    breadcrumb: ["Verkauf", "Heute"],
    statuses: { deliver: "Zu liefern", paid: "Bezahlt", invoiced: "Fakturiert" },
    customers: ["Baustelle Bonamoussadi", "Ladenkunde", "Firma Beispiel"],
    money: "F",
    site: {
      title: "Baustoffhandel Beispiel",
      line: "Baumaterial in Bonamoussadi",
      call: "Anrufen",
      whatsapp: "Per WhatsApp bestellen",
      map: "Route",
      hours: "Mo–Sa · 7:30–18 Uhr",
    },
    flow: {
      title: "Wohin Ihre Daten gehen",
      docs: "Ihre Dokumente",
      docsSub: "Rechnungen, Verträge, Abläufe",
      server: "Server in Ihren Räumen",
      serverSub: "Open-Source-KI-Modell",
      team: "Ihr Team",
      teamSub: "Fragen und Zusammenfassungen",
      cloud: "Online-KI",
      cloudSub: "nichts wird dorthin gesendet",
    },
  },

  home: {
    meta: {
      title: "Odoo für KMU in Douala: Verkauf und Lager · jerf & jason",
      description:
        "Verkauf und Lager an einem Ort, und Ihre Kunden bleiben bei WhatsApp. jerf & jason führt Odoo für KMU in Douala ein. Kostenloses Gespräch, Preis auf Anfrage.",
    },
    hero: {
      eyebrowStrong: "Odoo für KMU",
      eyebrow: "Douala und Deutschland",
      title: {
        strong: "Ihr Verkauf und Ihr Lager an einem Ort.",
        muted: "Ihre Kunden bleiben bei WhatsApp.",
      },
      lead: "Wir führen Odoo in Ihrem Unternehmen ein: Aufträge, Lager und Rechnungen in einem Werkzeug, eingestellt auf Ihre Arbeitsweise.",
      facts: [
        { value: "30 Minuten", label: "kostenloses Gespräch, unverbindlich" },
        { value: "Festpreis", label: "schriftlich, vor Projektbeginn" },
      ],
    },
    problem: {
      eyebrow: "Der Alltag",
      title: {
        strong: "Excel und WhatsApp funktionieren, bis sie nicht mehr reichen.",
        muted: "Vielleicht kennen Sie diese Sätze.",
      },
      rows: [
        {
          quote: "„Wie viele Sack haben wir noch? Warte, ich zähle nach.“",
          body: "Der Bestand stimmt nur am Tag der Inventur. Dazwischen verkauft man, was fehlt, oder kauft nach, was noch da ist.",
        },
        {
          quote: "„Die Bestellung war in der WhatsApp-Gruppe, hat sie jemand gesehen?“",
          body: "Aufträge kommen per Nachricht, per Anruf, an der Theke. Eine vergessene Bestellung ist ein verlorener Kunde.",
        },
        {
          quote: "„Welche Datei ist denn die richtige?“",
          body: "Jeder hat seine eigene Kopie der Tabelle. Die Zahlen passen nicht zusammen, und der Chef prüft abends nach.",
        },
      ],
    },
    process: {
      eyebrow: "So läuft es ab",
      title: { strong: "Vier Schritte, vom ersten Gespräch bis Ihr Team allein damit arbeitet." },
      steps: [
        {
          title: "Kostenloses Gespräch",
          body: "30 Minuten, um Ihr Geschäft zu verstehen: was Sie verkaufen, woher Aufträge kommen, wie Sie das Lager führen.",
        },
        {
          title: "Analyse und Angebot",
          body: "Wir sehen uns Ihre Dateien und Abläufe an und schicken ein schriftliches Angebot mit allem, was enthalten ist und was nicht.",
        },
        {
          title: "Einführung",
          body: "Odoo wird auf Ihre Artikel, Preise und Kunden eingestellt. Ihre Excel-Tabellen werden übernommen, Sie fangen nicht bei null an.",
        },
        {
          title: "Schulung und Begleitung",
          body: "Ihr Team lernt mit den eigenen Daten. In den ersten Wochen der Nutzung sind wir erreichbar. [confirm]",
        },
      ],
    },
    result: {
      eyebrow: "Was Sie bekommen",
      title: {
        strong: "Ein Werkzeug, in dem alle dieselben Zahlen sehen.",
        muted: "Im Büro, im Laden oder auf dem Handy.",
      },
      items: [
        {
          title: "Aktueller Bestand",
          body: "Jeder Verkauf und jede Lieferung aktualisiert das Lager. Eine Warnung meldet, wenn ein Artikel unter Ihren Mindestbestand fällt.",
        },
        {
          title: "Alle Aufträge an einem Ort",
          body: "Ob per WhatsApp, Telefon oder an der Theke: Jeder Auftrag wird an einer Stelle erfasst und bis zur Lieferung verfolgt.",
        },
        {
          title: "Rechnungen mit zwei Klicks",
          body: "Die Rechnung entsteht aus dem Auftrag, ohne Abtippen. Sie sehen, wer bezahlt hat und wer noch schuldet.",
        },
        {
          title: "Ihre Daten gehören Ihnen",
          body: "Odoo ist Open-Source-Software. Ihre Daten lassen sich jederzeit exportieren, und Sie sind danach nicht an uns gebunden.",
        },
      ],
    },
    check: {
      eyebrow: "Kurztest",
      title: { strong: "Passt Odoo zu Ihnen?", muted: "Fünf Fragen, eine ehrliche Antwort." },
      intro: "Das Ergebnis kann auch lauten: jetzt noch nicht.",
      privacy: "Ihre Antworten bleiben in Ihrem Browser. Nichts wird gesendet oder gespeichert.",
      answers: { yes: "Ja", partly: "Teilweise", no: "Nein" },
      questions: [
        {
          id: "excel",
          text: "Verkauf oder Lager werden in Excel, einem Heft oder WhatsApp geführt.",
          weights: { odoo: 2 },
        },
        {
          id: "compter",
          text: "Um den Bestand zu kennen, muss jemand nachzählen.",
          weights: { odoo: 2 },
        },
        {
          id: "en-ligne",
          text: "Kunden suchen Sie online und finden nichts Klares über Sie.",
          weights: { web: 2 },
        },
        {
          id: "documents",
          text: "Ihr Team verliert Zeit damit, Dokumente zu suchen oder zu lesen: Verträge, Rechnungen, Abläufe.",
          weights: { ki: 2 },
        },
      ],
      readiness: {
        id: "temps",
        text: "Jemand im Team kann während der Einführung einige Stunden pro Woche für das Projekt einplanen.",
        note: "Klären Sie von Anfang an, wer das Projekt bei Ihnen begleitet. Fehlt diese Zeit, starten Sie besser später.",
      },
      restart: "Neu starten",
      back: "Vorherige Frage",
      partialNote:
        "Ihre Antworten sind nicht eindeutig. Ein Gespräch reicht, um zu sehen, ob sich das Projekt lohnt.",
      laterLabel: "Wenn es so weit ist, beginnen Sie hier:",
      resultHeading: "Unsere Einschätzung",
      alsoLabel: "Auch interessant:",
      booking: "Kostenloses Gespräch buchen",
      results: {
        odoo: {
          title: "Odoo spart Ihnen Zeit.",
          body: "Ihre Antworten beschreiben genau den Fall, für den wir Odoo einführen: Verkauf und Lager von Hand geführt. Damit fangen wir an.",
          link: { label: "Zum Odoo-Angebot", page: "odoo" },
        },
        odooLight: {
          title: "Odoo kann helfen, das prüfen wir gemeinsam.",
          body: "Einen Teil führen Sie von Hand, aber nicht alles. Zeigen Sie uns, wie Sie arbeiten: Wir sagen Ihnen, ob sich der Wechsel lohnt.",
          link: { label: "Zum Odoo-Angebot", page: "odoo" },
        },
        later: {
          title: "Jetzt noch nicht.",
          body: "Der Bedarf ist da, aber niemand kann das Projekt bei Ihnen begleiten. Auch ein gutes Werkzeug bliebe ungenutzt. Kommen Sie wieder, wenn jemand einige Stunden pro Woche dafür hat.",
          link: { label: "So arbeiten wir", page: "about" },
        },
        web: {
          title: "Beginnen Sie mit einer klaren Website.",
          body: "Kunden müssen Sie zuerst finden. Eine einfache Website mit Produkten, Adresse und WhatsApp-Button löst das.",
          link: { label: "Zum Website-Angebot", page: "web" },
        },
        ki: {
          title: "Eine lokale KI kann helfen.",
          body: "Eine Open-Source-KI auf Ihrem eigenen Rechner kann Dokumente lesen und zusammenfassen, ohne sie ins Internet zu schicken.",
          link: { label: "Zum KI-Angebot", page: "ki" },
        },
        none: {
          title: "Im Moment brauchen Sie uns nicht.",
          body: "Ihre heutigen Werkzeuge scheinen zu reichen. Wenn Ihr Geschäft wächst und die Tabellen nicht mehr mitkommen, machen Sie den Test noch einmal.",
          link: { label: "So arbeiten wir", page: "about" },
        },
      },
    },
    next: {
      eyebrow: "Und danach",
      title: {
        strong: "Wenn Verkauf und Lager stimmen, zwei weitere Themen.",
        muted: "Nur wenn Sie sie brauchen.",
      },
      items: [
        {
          title: "Eine Website, die zu Ihnen passt",
          body: "Ihre Produkte, Adresse, Öffnungszeiten und ein Button, um per WhatsApp zu bestellen. Lädt schnell, auch bei schwacher Verbindung.",
          link: { label: "Websites", page: "web" },
        },
        {
          title: "Eine KI, die bei Ihnen läuft",
          body: "Ein Open-Source-KI-Modell auf Ihrem eigenen Rechner, um Dokumente zusammenzufassen und wiederzufinden. Ihre Dateien bleiben im Haus.",
          link: { label: "Lokale KI", page: "ki" },
        },
      ],
    },
    team: {
      eyebrow: "Wer wir sind",
      title: {
        strong: "Zwei Gründer, einer in Douala, einer in Deutschland.",
        muted: "Sie sprechen immer mit einem von uns.",
      },
      body: "Jason kümmert sich um Odoo, Entwicklung und Design und trifft die Kunden in Douala. Jerf kümmert sich von Deutschland aus um lokale KI und Sicherheit. Kein Vertrieb zwischen Ihnen und denen, die die Arbeit machen.",
      link: { label: "Unsere Werdegänge", page: "about" },
    },
    protect: {
      eyebrow: "Ihre Sicherheiten",
      title: { strong: "Wir fangen gerade erst an: Das schützt Sie." },
      items: [
        {
          title: "Ein schriftlicher Preis vor dem Start",
          body: "Im Angebot steht, was enthalten ist und was nicht. Ohne Ihre Zusage beginnt nichts.",
        },
        {
          title: "Ihre Daten bleiben Ihre",
          body: "Artikel, Kunden, Aufträge und Rechnungen lassen sich jederzeit exportieren.",
        },
        {
          title: "Sie können uns verlassen",
          body: "Odoo ist bekannt und Open Source. Ein anderer Dienstleister kann übernehmen.",
        },
        {
          title: "Jemand vor Ort",
          body: "Jason lebt in Douala und trifft die Kunden. Wer Ihnen antwortet, macht auch die Arbeit.",
        },
      ],
    },
    faq: {
      eyebrow: "Häufige Fragen",
      title: { strong: "Was man uns vor dem Start fragt." },
      items: [
        {
          question: "Was macht jerf & jason, und für wen?",
          answer:
            "jerf & jason führt Odoo bei KMU in Douala ein, die Verkauf und Lager in Excel, einem Heft oder WhatsApp führen: Einrichtung, Datenübernahme und Schulung. Dazu kommen Websites und Open-Source-KI auf dem Rechner des Kunden. Die Agentur hat zwei Gründer, einen in Douala und einen in Deutschland.",
        },
        {
          question: "Was kostet eine Odoo-Einführung?",
          answer:
            "Der Preis hängt von der Zahl der Nutzer, den Modulen und der Datenübernahme ab. Mehrere Läden, viele zu bereinigende Artikel oder Sonderwünsche erhöhen ihn. Wer nur mit Verkauf und Lager beginnt, zahlt weniger. Nach dem kostenlosen Gespräch und der Analyse erhalten Sie ein schriftliches Festpreisangebot.",
        },
        {
          question: "Ist Odoo kostenlos?",
          answer:
            "Odoo Community ist Open Source und lizenzfrei. Odoo Enterprise kostet pro Nutzer und wird von der Odoo S.A. berechnet. Wir empfehlen die Version, die für Ihren Bedarf reicht.",
        },
        {
          question: "Braucht man eine gute Internetverbindung?",
          answer:
            "Odoo läuft im Browser. Es kann online gehostet werden oder auf einem Server in Ihren Räumen, nutzbar auch bei Internetausfall. Wir entscheiden gemeinsam nach Ihrer Lage. [confirm]",
        },
        {
          question: "Ist WhatsApp mit Odoo verbunden?",
          answer:
            "In einer Grundinstallation nicht automatisch: Jemand liest die Nachricht und erfasst den Auftrag, nur einmal. Für Ihre Kunden ändert sich nichts. Odoo Enterprise bietet ein kostenpflichtiges WhatsApp-Modul, wenn die Menge es rechtfertigt.",
        },
        {
          question: "Was passiert bei einem Stromausfall?",
          answer:
            "Ist Odoo online gehostet, sind Ihre Daten nicht betroffen: Sie arbeiten mit Handy oder Laptop über mobile Daten weiter. Steht der Server bei Ihnen, braucht er eine USV und stoppt, wenn deren Batterie leer ist.",
        },
        {
          question: "Was passiert mit unseren Excel-Dateien?",
          answer:
            "Sie werden in Odoo übernommen: Artikel, Kunden, Preise und Anfangsbestand. Sie fangen nicht bei null an.",
        },
        {
          question: "Sind Sie offizieller Odoo-Partner?",
          answer:
            "Nein. Wir arbeiten unabhängig mit der Open-Source-Software Odoo. Das sagen wir offen, damit Sie informiert entscheiden.",
        },
      ],
    },
  },

  odoo: {
    meta: {
      title: "Odoo-Einführung für Verkauf und Lager",
      description:
        "Verkauf, Lager und Rechnungen in Odoo, eingestellt für Ihr KMU in Douala. Übernahme Ihrer Excel-Dateien, Schulung des Teams, Preis auf Anfrage.",
    },
    serviceType: "Odoo-Einführung (Verkauf, Lager, Rechnungen)",
    hero: {
      eyebrow: "Hauptangebot",
      title: {
        strong: "Verkauf und Lager sauber in Odoo.",
        muted: "Eingestellt auf Ihre Arbeitsweise.",
      },
      lead: "Wir richten Odoo ein, übernehmen Ihre Excel-Dateien und schulen Ihr Team. Sie wissen jederzeit, was verkauft ist, was übrig ist und wer noch zahlen muss.",
    },
    problem: {
      eyebrow: "Ausgangslage",
      title: { strong: "Teuer ist nicht Excel, teuer ist, was man nicht sieht." },
      rows: [
        {
          title: "Der Phantombestand",
          body: "Die Tabelle sagt 12 Sack, im Lager sind 4. Man verspricht dem Kunden, was nicht da ist.",
        },
        {
          title: "Verstreute Aufträge",
          body: "Ein Teil in WhatsApp, ein Teil am Telefon, ein Teil auf Papier. Niemand hat die vollständige Liste.",
        },
        {
          title: "Vergessene offene Posten",
          body: "Ohne Rechnungsübersicht wird zufällig gemahnt, oder gar nicht.",
        },
      ],
    },
    work: {
      eyebrow: "Was wir einrichten",
      title: { strong: "Die Module, die Sie brauchen, nicht mehr." },
      intro:
        "Odoo hat Dutzende Module. Zum Start nutzt ein Handelsunternehmen meist drei oder vier.",
      items: [
        {
          title: "Verkauf",
          body: "Angebote, Aufträge und Preise pro Kunde. Jeder Auftrag behält seine Quelle: WhatsApp, Telefon oder Theke.",
        },
        {
          title: "Lager",
          body: "Zugänge, Abgänge und Umlagerungen zwischen Standorten. Nachbestell-Warnungen nach Ihren Mindestbeständen.",
        },
        {
          title: "Rechnungen",
          body: "Rechnungen aus dem Auftrag, erfasste Zahlungen, Liste der offenen Posten.",
        },
        {
          title: "Einkauf",
          body: "Lieferantenbestellungen und Wareneingang, damit der Bestand ab Ankunft stimmt.",
        },
        {
          title: "Kasse",
          body: "Wenn Sie eine Theke haben: eine Kasse am selben Lager. Optional.",
        },
      ],
    },
    process: {
      eyebrow: "Ablauf",
      title: { strong: "Vom Gespräch bis zum ersten Tag ohne Excel." },
      steps: [
        {
          title: "30-Minuten-Gespräch",
          body: "Kostenlos. Sie beschreiben Ihr Geschäft, wir sagen, ob Odoo passt.",
        },
        {
          title: "Analyse",
          body: "Wir prüfen Ihre Dateien und Abläufe und legen gemeinsam den Umfang fest.",
        },
        {
          title: "Schriftliches Angebot",
          body: "Festpreis, enthaltene Module, Datenübernahme, Schulung. Ohne Ihre Zusage beginnt nichts.",
        },
        {
          title: "Einrichtung und Übernahme",
          body: "Odoo wird eingestellt, Artikel, Kunden und Bestände werden aus Excel importiert.",
        },
        {
          title: "Schulung",
          body: "Mit Ihren eigenen Daten, für die Menschen, die täglich damit arbeiten.",
        },
      ],
    },
    extra: {
      eyebrow: "Community oder Enterprise",
      title: {
        strong: "Zwei Odoo-Versionen.",
        muted: "Wir helfen bei der Wahl, ohne die teurere zu verkaufen.",
      },
      rows: [
        {
          title: "Odoo Community",
          body: "Open Source, lizenzfrei. Deckt Verkauf, Lager, Einkauf und einfache Rechnungen ab. Für viele KMU genug.",
        },
        {
          title: "Odoo Enterprise",
          body: "Kostenpflichtige Lizenz pro Nutzer, berechnet von der Odoo S.A. Mit zusätzlichen Modulen und der offiziellen Mobil-App.",
        },
      ],
      note: "Die Preise der Enterprise-Lizenzen legt die Odoo S.A. fest und veröffentlicht sie auf ihrer Website.",
    },
    price: {
      eyebrow: "Preis",
      title: { strong: "Ein Festpreis, vor dem Start vereinbart." },
      body: "Jedes KMU hat eigene Artikel, Mengen und Gewohnheiten. Nach der Analyse erhalten Sie ein schriftliches Festpreisangebot.",
      includes: [
        "Einrichtung der gewählten Module",
        "Übernahme Ihrer Excel-Dateien (Artikel, Kunden, Anfangsbestand)",
        "Schulung Ihres Teams mit Ihren Daten",
        "Begleitung in den ersten Wochen [confirm]",
      ],
      note: "Enterprise-Lizenzen und Hosting, falls nötig, stehen gesondert im Angebot.",
    },
    notFit: {
      eyebrow: "Ehrlich gesagt",
      title: { strong: "Nicht das Richtige, wenn …" },
      items: [
        "Sie wenige Artikel verkaufen und ein Heft wirklich reicht.",
        "niemand im Team Zeit hat, die Einführung zu begleiten.",
        "Sie eine Software suchen, die ohne jede Änderung Ihrer Gewohnheiten läuft.",
      ],
    },
    faq: {
      eyebrow: "Fragen",
      title: { strong: "Fragen zu Odoo." },
      items: [
        {
          question: "Wie lange dauert die Einführung?",
          answer:
            "Das hängt von Artikeln, Standorten und Nutzern ab. Die Dauer steht nach der Analyse im Angebot. [confirm]",
        },
        {
          question: "Geht das auch auf dem Handy?",
          answer:
            "Ja. Odoo öffnet sich im Browser des Handys. Odoo Enterprise bietet zusätzlich eine Mobil-App.",
        },
        {
          question: "Und wenn wir mehrere Läden haben?",
          answer:
            "Odoo verwaltet mehrere Lager. Jeder Laden sieht seinen Bestand, Umlagerungen werden verfolgt.",
        },
        {
          question: "Was, wenn wir nicht mehr mit Ihnen arbeiten?",
          answer:
            "Ihre Daten bleiben Ihre und lassen sich exportieren. Odoo ist weit verbreitet: Ein anderer Dienstleister kann übernehmen.",
        },
      ],
    },
    cta: {
      title: {
        strong: "Zeigen Sie uns Ihre Lagerdatei.",
        muted: "Wir sagen Ihnen, was Odoo ändern würde.",
      },
      body: "30 Minuten, kostenlos, unverbindlich.",
    },
  },

  web: {
    meta: {
      title: "Websites für KMU",
      description:
        "Eine klare Website für Ihr KMU: Produkte, Adresse, Öffnungszeiten und ein WhatsApp-Button. Schnell auch bei schwacher Verbindung. Preis auf Anfrage.",
    },
    serviceType: "Website-Erstellung",
    hero: {
      eyebrow: "Websites",
      title: {
        strong: "Eine Website, die klar sagt, was Sie verkaufen.",
        muted: "Und wo man Sie findet.",
      },
      lead: "Ihre Produkte, Adresse, Öffnungszeiten und ein Button zum Bestellen per WhatsApp. Schnell, gut lesbar auf dem Handy, und von Ihnen erweiterbar.",
    },
    problem: {
      eyebrow: "Die Lage",
      title: { strong: "Ihre Kunden suchen Sie auf dem Handy und finden oft nicht viel." },
      rows: [
        {
          title: "Nichts, oder fast nichts",
          body: "Keine Website, eine veraltete Facebook-Seite. Der Kunde ruft die Konkurrenz an.",
        },
        {
          title: "Eine langsame Seite",
          body: "Zu viele Bilder, zu viele Effekte. Bei schwacher Verbindung öffnet sie sich nie.",
        },
        {
          title: "Kein Weg zum Bestellen",
          body: "Der Besucher weiß nicht, wie er Sie erreicht oder ob Sie das Produkt haben.",
        },
      ],
    },
    work: {
      eyebrow: "Was wir machen",
      title: { strong: "Eine einfache, schnelle Website, die Ihnen gehört." },
      items: [
        {
          title: "Klare Texte",
          body: "Wir schreiben mit Ihnen, was Sie verkaufen, für wen und wie man bestellt.",
        },
        {
          title: "Fürs Handy gedacht",
          body: "Die meisten Besucher kommen vom Handy. Die Seite ist zuerst für sie gebaut.",
        },
        {
          title: "Schnell",
          body: "Leichte Seiten, optimierte Bilder: Die Website öffnet sich auch bei schwacher Verbindung.",
        },
        {
          title: "WhatsApp und Google Maps",
          body: "Ein Button zum Schreiben, einer für die Route, und Ihr Google-Unternehmensprofil in Ordnung gebracht.",
        },
        {
          title: "Ihre Konten, Ihre Zugänge",
          body: "Domain und Hosting laufen auf Ihren Namen. Sie behalten die Kontrolle.",
        },
      ],
    },
    process: {
      eyebrow: "Ablauf",
      title: { strong: "Vier Schritte bis zum Livegang." },
      steps: [
        { title: "Gespräch", body: "Was Sie verkaufen, an wen, und was die Website leisten soll." },
        { title: "Texte und Aufbau", body: "Wir schreiben die Seiten mit Ihnen, vor dem Design." },
        {
          title: "Design und Entwicklung",
          body: "Eine erste Version zur Freigabe, dann die Korrekturen.",
        },
        {
          title: "Livegang",
          body: "Domain, Hosting, Google-Profil. Wir zeigen Ihnen, wie Sie Texte ändern.",
        },
      ],
    },
    price: {
      eyebrow: "Preis",
      title: { strong: "Ein Festpreis, je nach Seitenzahl." },
      body: "Eine Website mit wenigen Seiten kostet nicht so viel wie ein Onlineshop. Das Angebot nennt Seiten, Texte und Termine.",
      includes: [
        "Texte gemeinsam mit Ihnen",
        "Design fürs Handy",
        "WhatsApp-Button und Route",
        "Livegang auf Ihrer Domain",
      ],
      note: "Domain und Hosting bezahlen Sie direkt beim Anbieter.",
    },
    notFit: {
      eyebrow: "Ehrlich gesagt",
      title: { strong: "Nicht das Richtige, wenn …" },
      items: [
        "Sie einen großen Onlineshop mit Zahlung und Versand wollen: Das ist ein anderes Projekt.",
        "Sie noch kein klares Angebot zum Zeigen haben.",
      ],
    },
    faq: {
      eyebrow: "Fragen",
      title: { strong: "Fragen zu Websites." },
      items: [
        {
          question: "Können wir die Website selbst ändern?",
          answer:
            "Ja, einfache Texte wie Öffnungszeiten, Produkte und Kontaktdaten. Wir zeigen es Ihnen beim Livegang.",
        },
        {
          question: "Lässt sich die Website mit Odoo verbinden?",
          answer:
            "Ja. Odoo hat ein eigenes Website-Modul, praktisch, wenn Sie Produkte und Bestand online zeigen wollen.",
        },
        {
          question: "Machen Sie auch Social Media?",
          answer:
            "Nein. Wir machen die Website, die lokale Auffindbarkeit und das Google-Profil. Social-Media-Betreuung ist nicht unser Fach.",
        },
        {
          question: "In welchen Sprachen?",
          answer:
            "Auf Französisch oder Deutsch, je nach Ihren Kunden. Auch auf Englisch [confirm].",
        },
      ],
    },
    cta: {
      title: {
        strong: "Sprechen wir über Ihre Website.",
        muted: "Sie gehen mit einem klaren Plan, auch ohne uns.",
      },
      body: "30 Minuten, kostenlos, unverbindlich.",
    },
  },

  ki: {
    meta: {
      title: "Lokale Open-Source-KI für Unternehmen",
      description:
        "Eine Open-Source-KI auf Ihrem eigenen Rechner, um Dokumente zusammenzufassen und wiederzufinden. Ihre Dateien bleiben im Haus. Preis auf Anfrage.",
    },
    serviceType: "Einrichtung lokaler Open-Source-KI",
    hero: {
      eyebrow: "Lokale KI",
      title: {
        strong: "Eine KI, die bei Ihnen arbeitet.",
        muted: "Ihre Dokumente gehen nicht ins Internet.",
      },
      lead: "Wir installieren ein Open-Source-KI-Modell auf einem Rechner oder Server in Ihren Räumen. Ihr Team stellt Fragen zu Ihren Dokumenten, ohne sie einem Onlinedienst anzuvertrauen.",
    },
    problem: {
      eyebrow: "Warum lokal",
      title: {
        strong: "Online-KIs sind praktisch, aber Ihre Verträge und Rechnungen landen dort.",
      },
      rows: [
        {
          title: "Vertrauliche Daten",
          body: "Preise, Kunden, Verträge: Viele KMU zögern zu Recht, das an einen ausländischen Dienst zu schicken.",
        },
        {
          title: "Abos pro Person",
          body: "Online-Werkzeuge kosten jeden Monat und pro Nutzer. Ein Open-Source-Modell hat keine Lizenzgebühr.",
        },
        {
          title: "Abhängig vom Internet",
          body: "Ohne Verbindung keine KI. Ein Modell bei Ihnen läuft im lokalen Netz.",
        },
      ],
    },
    work: {
      eyebrow: "Was die KI kann",
      title: { strong: "Klare Aufgaben, mit Ihren Dokumenten." },
      intro: "Eine lokale KI zaubert nicht. Sie hilft bei wiederkehrenden Aufgaben mit Text.",
      items: [
        {
          title: "Zusammenfassen",
          body: "Ein Vertrag, ein Bericht, ein langer Austausch: das Wesentliche in wenigen Zeilen.",
        },
        {
          title: "Wiederfinden",
          body: "„Welches Zahlungsziel haben wir mit diesem Lieferanten?“ Die Antwort, mit dem Quelldokument.",
        },
        {
          title: "Auslesen",
          body: "Beträge, Daten und Referenzen einer Rechnung, bereit zur Erfassung.",
        },
        {
          title: "Entwürfe schreiben",
          body: "Eine Antwort an einen Kunden oder eine Mahnung, vor dem Senden zu prüfen.",
        },
      ],
    },
    process: {
      eyebrow: "Ablauf",
      title: { strong: "Erst ein Test, dann die Entscheidung." },
      steps: [
        { title: "Gespräch", body: "Welche Aufgaben Zeit kosten, mit welchen Dokumenten." },
        {
          title: "Test mit Ihren Dokumenten",
          body: "Ein Prototyp mit einer kleinen Auswahl Ihrer Dateien, um zu sehen, ob die Qualität reicht.",
        },
        {
          title: "Installation",
          body: "Das Modell wird auf Ihrem Rechner installiert, mit einer einfachen Oberfläche fürs Team.",
        },
        { title: "Schulung", body: "Wie man gut fragt, und wann man die Antwort prüft." },
      ],
    },
    extra: {
      eyebrow: "Die Grenzen, offen gesagt",
      title: { strong: "Was Sie vorher wissen sollten." },
      rows: [
        {
          title: "Passende Hardware",
          body: "Ein KI-Modell braucht einen leistungsfähigen Rechner. Wir sagen, was Sie kaufen sollten, oder nutzen Ihren, wenn er reicht.",
        },
        {
          title: "Strom",
          body: "Ein lokaler Rechner stoppt mit dem Strom. Wo Ausfälle häufig sind, gehört eine USV dazu.",
        },
        {
          title: "Immer gegenlesen",
          body: "Eine KI kann sich irren. Sie macht schneller, die Entscheidung bleibt beim Menschen.",
        },
      ],
    },
    price: {
      eyebrow: "Preis",
      title: { strong: "Ein Festpreis, nach dem Test." },
      body: "Der Test mit Ihren Dokumenten zeigt, was möglich ist. Das Angebot für die Installation folgt, mit der nötigen Hardware.",
      includes: [
        "Test mit einer Auswahl Ihrer Dokumente",
        "Installation eines Open-Source-Modells",
        "Einfache Oberfläche fürs Team",
        "Schulung zur Nutzung",
      ],
      note: "Hardware (Rechner, USV), falls nötig, steht gesondert im Angebot.",
    },
    notFit: {
      eyebrow: "Ehrlich gesagt",
      title: { strong: "Nicht das Richtige, wenn …" },
      items: [
        "Sie von einer KI Entscheidungen ohne Prüfung erwarten.",
        "Ihre Dokumente noch nicht digital sind: Fangen Sie dort an.",
        "Verkauf und Lager noch nicht stimmen: Odoo kommt zuerst.",
      ],
    },
    faq: {
      eyebrow: "Fragen",
      title: { strong: "Fragen zur lokalen KI." },
      items: [
        {
          question: "Welche Modelle nutzen Sie?",
          answer:
            "Open-Source-Modelle, deren Lizenz die kommerzielle Nutzung erlaubt. Die Wahl hängt von Ihren Dokumenten und Ihrer Hardware ab.",
        },
        {
          question: "Versteht die KI Französisch?",
          answer:
            "Ja. Aktuelle Open-Source-Modelle beherrschen Französisch und Englisch. Der Test mit Ihren Dokumenten prüft das.",
        },
        {
          question: "Werden unsere Daten zum Training genutzt?",
          answer:
            "Nein. Das Modell läuft bei Ihnen, ohne Verbindung zu einem externen Dienst. Ihre Dokumente gehen nirgendwohin.",
        },
        {
          question: "Hängt das mit Odoo zusammen?",
          answer:
            "Nein, es ist unabhängig. Eine lokale KI kann aber aus Odoo exportierte Dokumente lesen, etwa Rechnungen.",
        },
      ],
    },
    cta: {
      title: {
        strong: "Sie haben eine wiederkehrende Aufgabe mit Dokumenten?",
        muted: "Testen wir sie an einer Auswahl.",
      },
      body: "30 Minuten, kostenlos, unverbindlich.",
    },
  },

  about: {
    meta: {
      title: "Über uns: Agentur für Odoo und Web",
      description:
        "jerf & jason: zwei Gründer, Jason in Douala für Odoo und Web, Jerf in Deutschland für lokale KI und Sicherheit. Eine junge Agentur ohne Zwischenstufen.",
    },
    hero: {
      eyebrow: "Über uns",
      title: {
        strong: "Eine junge Agentur zwischen Douala und Deutschland.",
        muted: "Zwei Personen, keine Zwischenstufen.",
      },
      lead: "jerf & jason verbindet zwei Gründer mit sich ergänzenden Fähigkeiten: Odoo und Web auf der einen Seite, KI und Sicherheit auf der anderen.",
    },
    why: {
      eyebrow: "Warum die Agentur",
      title: { strong: "Werkzeuge, die Ihrer Arbeitsweise folgen." },
      body: [
        "Viele Start-ups und KMU arbeiten mit Werkzeugen, die nicht zu ihren Abläufen passen, und zögern, ihre Daten einer Online-KI anzuvertrauen.",
        "Wir haben unsere Fähigkeiten zusammengelegt, Jason bei Odoo und Web, Jerf bei KI und Sicherheit, um ihnen eine Website, ein passendes Odoo und eine Open-Source-KI bei ihnen vor Ort anzubieten.",
      ],
    },
    foundersHead: {
      eyebrow: "Die Gründer",
      title: { strong: "Wer die Arbeit macht." },
    },
    credentialsLabel: "Zertifikate und Abschlüsse",
    focusLabel: "Zuständig für",
    languagesLabel: "Sprachen",
    founders: [
      {
        firstName: "Jason",
        fullName: "Kitio Kana Max Jason",
        place: "Douala, Kamerun",
        role: "Mitgründer · Odoo, Web und Design",
        focus: ["Odoo", "Webentwicklung", "Design", "Kunden in Kamerun"],
        bio: [
          "Jason lebt in Douala und macht nach einer Licence Professionnelle einen Master in Software Engineering an der IUC.",
          "Als Fullstack-Entwickler und Product Designer war er 2025 bei HESDS Projektleiter, Entwickler und Designer. Heute entwickelt er Odoo-Module.",
        ],
        credentials: [
          "Google-Zertifikat Projektmanagement",
          "Licence Professionnelle",
          "Master Software Engineering an der IUC (laufend)",
        ],
        languages: "Französisch, Deutsch",
      },
      {
        firstName: "Jerf",
        fullName: "Kitio Feujio Jerf Brisel",
        place: "Sinzheim, Deutschland",
        role: "Mitgründer · Lokale KI und Cybersicherheit",
        focus: ["Lokale KI", "Cybersicherheit", "Kontakte in Deutschland"],
        bio: [
          "Jerf installiert die KI auf Ihrem eigenen Rechner: Er wählt mit Ihnen ein Open-Source-Modell, testet es mit Ihren Dokumenten und zeigt Ihrem Team, wie man eine Antwort prüft. Er kümmert sich auch um die Sicherheit.",
          "Geboren in Bafou, Kamerun, lebt er heute in Sinzheim. Nach dem naturwissenschaftlichen Abitur und einem Jahr Chemie an der Universität Douala wechselte er zur Informatik, vor allem Cybersicherheit und KI.",
          "Davor war er Deutschlehrer in Douala und hat rund 50 Menschen auf die Prüfungen B1/B2 vorbereitet.",
        ],
        credentials: ["Google-Zertifikat „Cybersecurity Foundations“", "Deutsch C1 (DSH-2)"],
        languages: "Französisch (Muttersprache), Deutsch (C1)",
      },
    ],
    facts: {
      eyebrow: "Offen gesagt",
      title: { strong: "Was wir sind, und was nicht." },
      rows: [
        {
          title: "Eine neue Agentur",
          body: "Wir fangen an. Noch keine Kundenliste zum Zeigen, und wir erfinden keine.",
        },
        {
          title: "Kein offizieller Odoo-Partner",
          body: "Wir arbeiten unabhängig mit der Open-Source-Software Odoo.",
        },
        { title: "Zwei Personen", body: "Wer Ihnen antwortet, macht auch die Arbeit." },
        {
          title: "Open Source zuerst",
          body: "Odoo Community und Open-Source-KI, wenn sie reichen: weniger Lizenzen, mehr Freiheit.",
        },
      ],
    },
  },

  contactPage: {
    meta: {
      title: "Kontakt: kostenloses 30-Minuten-Gespräch",
      description:
        "Buchen Sie ein kostenloses 30-Minuten-Gespräch mit jerf & jason über Verkauf, Lager und Odoo.",
    },
    hero: {
      eyebrow: "Kontakt",
      title: { strong: "Ein 30-Minuten-Gespräch zum Start.", muted: "Kostenlos, unverbindlich." },
      lead: "Sie erklären uns, wie Sie heute arbeiten. Wir sagen Ihnen offen, ob und wie wir helfen können.",
    },
    booking: {
      eyebrow: "Termin",
      title: { strong: "Wählen Sie einen Termin." },
      body: "Das Gespräch läuft per Video über Google Meet, auf Französisch oder Deutsch.",
      pending:
        "Die Online-Buchung kommt bald. Bis dahin schreiben Sie uns, wir schlagen einen Termin vor.",
    },
    channels: {
      eyebrow: "Schreiben Sie uns",
      title: { strong: "Schreiben Sie direkt einem von uns." },
      whatsappLabel: "WhatsApp",
    },
    prepare: {
      eyebrow: "Zur Vorbereitung",
      title: { strong: "Was uns im Gespräch hilft." },
      items: [
        "Ihre aktuelle Lager- oder Verkaufsdatei, auch unordentlich",
        "Wie viele Personen verkaufen oder das Lager führen",
        "Wie Aufträge ankommen: WhatsApp, Telefon, Theke",
        "Was Sie heute am meisten Zeit kostet",
      ],
    },
    after: {
      eyebrow: "Nach dem Gespräch",
      title: { strong: "Wie es weitergeht." },
      steps: [
        {
          title: "Eine schriftliche Zusammenfassung",
          body: "Was wir verstanden haben und was wir empfehlen. [Antwortzeit]",
        },
        {
          title: "Ein Angebot, wenn Sie möchten",
          body: "Festpreis, klarer Umfang. Sie entscheiden ohne Druck.",
        },
        {
          title: "Oder ein ehrlicher Rat",
          body: "Wenn wir nicht die richtige Lösung sind, sagen wir es.",
        },
      ],
    },
  },

  legal: {
    meta: { title: "Impressum", description: "Impressum der Website jerf & jason." },
    title: "Impressum",
    notice:
      "Vorlage, die vor dem Livegang von einer Fachperson geprüft werden muss. Angaben in eckigen Klammern sind zu ergänzen.",
    updated: "Stand: 27. Dezember 2026",
    sections: [
      {
        heading: "Angaben gemäß § 5 DDG",
        body: [
          "jerf & jason, Startup, derzeit ohne Rechtsform",
          "[Vollständige Anschrift]",
          `Kontakt: ${REACH}`,
          "Verantwortlich: Kitio Feujio Jerf Brisel und Kitio Kana Max Jason",
        ],
      },
      {
        heading: "Register und Steuern",
        body: [
          "jerf & jason ist derzeit in keinem Register eingetragen. Diese Seite wird aktualisiert, sobald sich das ändert.",
        ],
      },
      {
        heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
        body: ["Kitio Feujio Jerf Brisel und Kitio Kana Max Jason, [Anschrift]"],
      },
      {
        heading: "Marken",
        body: [
          "Odoo ist eine Marke der Odoo S.A. jerf & jason ist kein offizieller Odoo-Partner und nicht mit der Odoo S.A. verbunden.",
          "Andere genannte Produktnamen gehören ihren Inhabern.",
        ],
      },
      {
        heading: "Inhalte",
        body: [
          "Die gezeigten Bildschirme sind Beispiele mit fiktiven Daten. Sie zeigen keine echten Kunden.",
        ],
      },
    ],
  },

  privacy: {
    meta: {
      title: "Datenschutz",
      description: "Wie jerf & jason mit Ihren personenbezogenen Daten umgeht.",
    },
    title: "Datenschutz",
    notice:
      "Vorlage, die vor dem Livegang von einer Fachperson geprüft werden muss (DSGVO und anwendbares kamerunisches Recht).",
    updated: "Stand: 27. Dezember 2026",
    sections: [
      {
        heading: "1. Kurz gesagt",
        body: [
          "Diese Website setzt keine Cookies, nutzt keine Reichweitenmessung und lädt keine Skripte Dritter.",
          "Der Test „Passt Odoo zu Ihnen?“ läuft vollständig in Ihrem Browser. Ihre Antworten werden weder gesendet noch gespeichert.",
        ],
      },
      {
        heading: "2. Verantwortlicher",
        body: [
          `Kitio Kana Max Jason und Kitio Feujio Jerf Brisel (jerf & jason), [Anschrift], ${REACH}`,
        ],
      },
      {
        heading: "3. Hosting",
        body: [
          "Die Website wird bei Vercel Inc. (USA) gehostet. Bei jedem Aufruf speichert der Hoster technische Protokolle (IP-Adresse, Zeitpunkt, aufgerufene Seite), um den Dienst abzusichern. Details: vercel.com/legal/privacy-notice",
        ],
      },
      {
        heading: "4. Wenn Sie uns schreiben",
        body: [
          "Schreiben Sie uns per E-Mail oder WhatsApp, nutzen wir Ihre Daten nur, um zu antworten und auf Wunsch ein Angebot zu erstellen.",
        ],
      },
      {
        heading: "5. Terminbuchung",
        body: [
          "Die Buchung läuft über Calendly, das Ihren Namen, Ihre E-Mail und den gewählten Termin verarbeitet. Datenschutzerklärung: calendly.com/legal/privacy-notice",
        ],
      },
      {
        heading: "6. Ihre Rechte",
        body: [
          `Sie können Auskunft, Berichtigung, Löschung und Einschränkung verlangen und der Verarbeitung widersprechen. Schreiben Sie uns: ${REACH}.`,
          "Sie können sich zudem bei einer Datenschutzaufsichtsbehörde beschweren.",
        ],
      },
    ],
  },
};
