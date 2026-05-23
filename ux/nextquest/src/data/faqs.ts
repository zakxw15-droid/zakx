export interface FAQ {
  question: string
  answer: string
}

export const faqs: FAQ[] = [
  {
    question: "Ersetzen Sie unser ERP?",
    answer:
      "Nein. Wir setzen auf bestehende Systeme auf. Unser Ansatz ist es, Automatisierung um Ihr ERP herum zu bauen – nicht es zu ersetzen. Das schützt Ihre bestehenden Investitionen und vermeidet Risiken.",
  },
  {
    question: "Brauchen wir eine API für die Automatisierung?",
    answer:
      "Nicht immer. Wenn eine API verfügbar ist, nutzen wir sie. Wenn nicht, prüfen wir Alternativen wie RPA (UI-Automation), OCR-Dokumentenerkennung oder Microsoft Power Platform. Der beste Weg hängt von Ihrem Systemumfeld ab.",
  },
  {
    question: "Ist die Lösung DSGVO-konform?",
    answer:
      "Wir planen jede Lösung so, dass Datenflüsse, Zugriffe und Speicherorte transparent sind. Die konkrete Prüfung der DSGVO-Konformität erfolgt projektspezifisch und in Abstimmung mit Ihrem Datenschutzbeauftragten.",
  },
  {
    question: "Wie lange dauert ein erstes Projekt?",
    answer:
      "Ein klar abgegrenzter Starter-Prozess kann typischerweise in wenigen Wochen umgesetzt werden. Die genaue Dauer hängt von Systemzugängen, Schnittstellen und der Komplexität des Prozesses ab. Im Erstgespräch geben wir Ihnen eine realistische Einschätzung.",
  },
  {
    question: "Für wen lohnt sich AutoFlow?",
    answer:
      "AutoFlow lohnt sich für Unternehmen mit wiederkehrenden manuellen Prozessen – besonders bei Rechnungen, Dokumenten, Excel-Dateien, E-Mail-Abläufen oder ERP-Eingaben. Typischerweise sind das KMU ab etwa 20 Mitarbeitern, aber auch kleinere Teams profitieren bereits von einzelnen Automationen.",
  },
  {
    question: "Können wir klein starten?",
    answer:
      "Ja. Der empfohlene Einstieg ist ein einzelner Use Case mit messbarem Nutzen. Sie sehen die konkreten Ergebnisse, bevor wir größer denken. Viele Kunden starten mit AutoFlow Starter und erweitern später auf AutoFlow Operations.",
  },
]
