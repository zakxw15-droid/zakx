export interface TeamMember {
  role: string
  description: string
}

export const teamMembers: TeamMember[] = [
  {
    role: "Geschäftsführung & Finanzen",
    description: "Strategie, Kundenbeziehungen, Finanzen und Rechtliches.",
  },
  {
    role: "Automation Engineering",
    description: "Technische Umsetzung: Power Automate, RPA, OCR, SAP-Integration, Dashboards.",
  },
  {
    role: "Vertrieb & Kundenakquise",
    description: "Erstgespräche, Bedarfsanalyse, Angebote und Kundenbetreuung.",
  },
  {
    role: "Marketing & Tool-Implementierung",
    description: "Online-Präsenz, Demo-Umgebungen, Dokumentation und interne Tools.",
  },
]

export const companyStory = `Wir sind ein kleines, fokussiertes Gründerteam aus Stuttgart. Unser Vorteil ist nicht Größe, sondern Nähe zum Kunden, schnelle Umsetzung und pragmatisches Denken.

Als IT-Dienstleister für Prozessautomatisierung arbeiten wir mit Unternehmen zusammen, die keine Zeit für manuelle Routinearbeiten haben – und keine Lust auf überdimensionierte Beratungsprojekte.

Wir heißen nicht nur NextQuest, wir leben es: Unser Antrieb ist die nächste Frage nach besserer, effizienterer Automation.`
