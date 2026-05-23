import { FileText, Workflow, ScanLine, Monitor, LayoutDashboard, Wrench, Search } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export interface Service {
  icon: LucideIcon
  title: string
  description: string
  details: string[]
}

export const services: Service[] = [
  {
    icon: Search,
    title: "Prozessanalyse",
    description: "Wir analysieren Ihre bestehenden Abläufe und identifizieren Automatisierungspotenziale.",
    details: [
      "Aufnahme von IST-Prozessen",
      "Identifikation von Engpässen und Medienbrüchen",
      "Bewertung des Automatisierungspotenzials",
      "Dokumentation mit Handlungsempfehlung",
    ],
  },
  {
    icon: Workflow,
    title: "Workflow-Automatisierung",
    description: "Wiederkehrende Abläufe automatisieren wir mit Microsoft Power Automate, n8n oder Zapier.",
    details: [
      "E-Mail-basierte Workflows und Freigaben",
      "Dokumentenrouting und Statusverfolgung",
      "Integration von Microsoft 365, SharePoint, Teams",
      "Schnittstellen zu ERP- und CRM-Systemen",
    ],
  },
  {
    icon: ScanLine,
    title: "Live-OCR & Dokumentenverarbeitung",
    description: "Automatische Erkennung und Extraktion von Daten aus Rechnungen, Lieferscheinen und Formularen.",
    details: [
      "Rechnungseingangsverarbeitung mit OCR",
      "Datenextraktion aus PDFs und Scans",
      "Automatische Klassifikation und Weiterleitung",
      "Integration in DATEV, SAP und DMS",
    ],
  },
  {
    icon: Monitor,
    title: "RPA / UI-Automation",
    description: "Robotic Process Automation für Systeme ohne API – sicher, kontrolliert und nachvollziehbar.",
    details: [
      "SAP GUI Automatisierung",
      "DATEV Dateneingabe",
      "Legacy-ERP-Integration",
      "Browser- und Desktop-Automation",
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Microsoft Power Platform",
    description: "Interne Tools, Apps und workflows mit Power Apps, Power Automate und Power BI.",
    details: [
      "Power Apps für interne Geschäftsprozesse",
      "Power BI Dashboards für das Management",
      "Power Automate für übergreifende Workflows",
      "Individuelle Web-Dashboards",
    ],
  },
  {
    icon: Wrench,
    title: "Support, Wartung & Optimierung",
    description: "Laufende Betreuung Ihrer Automationen – damit alles reibungslos läuft.",
    details: [
      "Monitoring und Fehlerbehebung",
      "Anpassungen bei Prozessänderungen",
      "Regelmäßige Optimierung und Erweiterung",
      "Anwender-Support",
    ],
  },
  {
    icon: FileText,
    title: "Automatisierungsstrategie",
    description: "Eine realistische Roadmap für Ihre Automation – Schritt für Schritt, abgestimmt auf Ihr Unternehmen.",
    details: [
      "Potenzialanalyse über mehrere Abteilungen",
      "Priorisierung nach Aufwand und Nutzen",
      "Technologieauswahl und Architektur",
      "Umsetzungsfahrplan mit Meilensteinen",
    ],
  },
]
