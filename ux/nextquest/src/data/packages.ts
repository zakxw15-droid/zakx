export interface Package {
  name: string
  subtitle: string
  description: string
  price: string
  supportPrice: string
  features: string[]
  useCases: string[]
  cta: string
  featured?: boolean
}

export const packages: Package[] = [
  {
    name: "AutoFlow Starter",
    subtitle: "Ein klar definierter Prozess – ein messbares Ergebnis.",
    description:
      "Ideal für den ersten Schritt in die Automatisierung. Wir analysieren einen einzelnen Vorgang, automatisieren die wiederkehrenden Schritte und übergeben eine funktionierende Lösung.",
    price: "ab 1.500 € Setup",
    supportPrice: "Support optional ab 99 € / Monat",
    features: [
      "Gezielte Prozessanalyse",
      "Ein automatisierter Workflow",
      "Basis-Dokumentation",
      "Übergabe-Session",
      "Optional: monatlicher Support",
    ],
    useCases: [
      "Rechnungseingang eines Lieferanten",
      "E-Mail-Benachrichtigung bei Bestelleingang",
      "PDF-Dokumente routen und ablegen",
    ],
    cta: "Starter besprechen",
  },
  {
    name: "AutoFlow Operations",
    subtitle: "Mehrere verbundene Workflows für Ihren Betriebsablauf.",
    description:
      "Für Unternehmen, die mehrere zusammenhängende Prozesse automatisieren wollen – mit Monitoring, Ausnahmebehandlung und Schulung.",
    price: "ab 4.500 € Setup",
    supportPrice: "Betrieb & Support ab 249 € / Monat",
    features: [
      "2–4 verbundene Workflows",
      "Monitoring-Konzept",
      "Ausnahmebehandlung und Fehlerprotokoll",
      "Mitarbeiterschulung",
      "Monatlicher Support inklusive",
    ],
    useCases: [
      "Rechnungseingang + Freigabe + ERP-Übergabe",
      "Excel-Daten → SAP GUI → Bestätigungsmail",
      "Dokumentenklassifikation mit Live-OCR",
    ],
    cta: "Operations anfragen",
    featured: true,
  },
  {
    name: "AutoFlow Scale",
    subtitle: "Automatisierung standardsieren – abteilungs- oder standortübergreifend.",
    description:
      "Für Unternehmen, die Automatisierung als festen Bestandteil ihrer IT-Strategie etablieren wollen – mit Governance, Dashboard und kontinuierlicher Optimierung.",
    price: "individuelles Angebot",
    supportPrice: "",
    features: [
      "Automatisierungs-Roadmap",
      "Mehrere Workflow-Module",
      "Dashboard- und Reporting-Layer",
      "Governance und Prozessdokumentation",
      "Kontinuierlicher Optimierungsplan",
    ],
    useCases: [
      "Standortübergreifendes Dokumentenmanagement",
      "Abteilungsübergreifende Berichtsstruktur",
      "Workflow-Vorlagenbibliothek",
    ],
    cta: "Scale anfragen",
  },
]
