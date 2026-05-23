import { FileText, FileSpreadsheet, Mail, CheckCircle, BarChart3 } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export interface UseCase {
  icon: LucideIcon
  title: string
  problem: string
  solution: string
  tools: string[]
  result: string
}

export const useCases: UseCase[] = [
  {
    icon: FileText,
    title: "Rechnungseingang automatisieren",
    problem:
      "Rechnungen trudeln per E-Mail als PDF-Anhang ein. Ein Mitarbeiter öffnet jede Rechnung manuell, prüft die Daten, leitet sie zur Freigabe weiter und überträgt sie in die Buchhaltung. Pro Rechnung dauert das 8–15 Minuten.",
    solution:
      "Eingehende E-Mail-Anhänge werden automatisch erkannt, per Live-OCR klassifiziert und relevante Felder (Rechnungsnummer, Betrag, Datum, Lieferant) extrahiert. Die Daten werden geprüft, an den zuständigen Freigebenden weitergeleitet und nach Freigabe für die Buchhaltung aufbereitet.",
    tools: ["Microsoft Power Automate", "Live-OCR / KI-Dokumentenerkennung", "SharePoint / DMS", "E-Mail-Workflow"],
    result: "Die Bearbeitungszeit pro Rechnung sinkt von 10 Minuten auf unter 2 Minuten. Durchlaufzeiten werden transparent.",
  },
  {
    icon: FileSpreadsheet,
    title: "Excel- und CSV-Daten nach SAP GUI übertragen",
    problem:
      "Ein Kunde erhält regelmäßig Excel- oder CSV-Dateien von Lieferanten oder Partnern. Die Daten müssen in SAP GUI eingegeben werden – ohne API. Ein Mitarbeiter kopiert jede Zeile manuell in die Maske. Fehler sind vorprogrammiert.",
    solution:
      "Eine UI-Automation öffnet die SAP-Maske, validiert die Quelldaten, trägt sie feldgenau ein und prüft auf Fehler. Bei Abweichungen wird der Vorgang zur manuellen Prüfung markiert. Ein Log dokumentiert jede Eingabe.",
    tools: ["RPA / UI-Automation", "SAP GUI", "Excel / CSV-Verarbeitung", "Validierungslogik"],
    result: "Dateneingabe in SAP läuft automatisiert und fehlerfrei. Das manuelle Abtippen entfällt komplett.",
  },
  {
    icon: Mail,
    title: "Auftragsdaten aus E-Mails strukturieren",
    problem:
      "Aufträge, Bestellungen oder Anfragen kommen per E-Mail, als PDF, als Bild oder als Freitext. Die Informationen werden manuell herausgesucht und in ERP, TMS oder ein internes Tool übertragen.",
    solution:
      "Eingehende E-Mails werden nach Absender, Betreff und Anhängen klassifiziert. Relevante Daten werden extrahiert, in ein einheitliches Format gebracht und per Schnittstelle oder UI-Automation an das Zielsystem übergeben.",
    tools: ["E-Mail-Workflow (Power Automate)", "OCR / Dokumentenerkennung", "ERP / TMS-Schnittstelle", "Validierung & Plausiprüfung"],
    result: "Auftragsdaten werden automatisch erfasst und weitergeleitet – ohne manuelles Erfassen und ohne Medienbruch.",
  },
  {
    icon: CheckCircle,
    title: "Freigabeprozesse digitalisieren",
    problem:
      "Rechnungen, Bestellungen, Urlaubsanträge oder Dienstleistungsgenehmigungen laufen per E-Mail, Zuruf oder Papier. Zuständigkeiten sind unklar, Fristen werden verpasst, ein Audit-Trail fehlt.",
    solution:
      "Freigaben laufen über einen definierten, automatisierten Workflow: Der Antrag wird eingereicht, die zuständige Person wird benachrichtigt, bei Nichtreaktion erfolgt eine Eskalation. Jeder Schritt wird protokolliert.",
    tools: ["Power Automate / n8n", "Microsoft Teams / E-Mail", "SharePoint-Liste", "Eskalationslogik"],
    result: "Freigaben erfolgen nachvollziehbar, fristgerecht und dokumentiert. Keine hängengebliebenen Vorgänge mehr.",
  },
  {
    icon: BarChart3,
    title: "Management-Dashboards erstellen",
    problem:
      "Kennzahlen liegen in Excel-Tabellen, ERP-Exporten und Microsoft 365 verstreut. Das Management erhält Berichte, die händisch erstellt werden – aufwändig, fehleranfällig und selten aktuell.",
    solution:
      "Wir bündeln die relevanten Datenquellen in einem Dashboard (Power BI oder leichtgewichtiges Web-Dashboard). Kennzahlen werden automatisch aktualisiert, visualisiert und bei Bedarf per E-Mail oder Teams verteilt.",
    tools: ["Power BI", "Excel / CSV-Datenquellen", "Microsoft 365", "Automatisierte Datenaktualisierung"],
    result: "Das Management sieht jederzeit aktuelle Kennzahlen. Händische Berichte entfallen. Entscheidungen basieren auf aktuellen Daten.",
  },
]
