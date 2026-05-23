"use client"

import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"
import SectionHeader from "./SectionHeader"
import MotionSection from "./MotionSection"

const problems = [
  "Rechnungen werden aus E-Mails manuell übertragen.",
  "Excel-Dateien werden wiederholt kopiert und geprüft.",
  "SAP-GUI oder Legacy-ERP haben keine einfache Schnittstelle.",
  "Freigaben laufen über E-Mail, Zuruf oder unklare Zuständigkeiten.",
  "Kleine Teams verlieren Zeit in Routinearbeiten.",
]

export default function ProblemSection() {
  return (
    <MotionSection className="section-padding bg-light-bg">
      <div className="container-site">
        <SectionHeader
          badge="Herausforderung"
          title="Viele Prozesse sind digital sichtbar, aber noch nicht automatisiert."
        />
        <div className="mx-auto max-w-2xl">
          <ul className="space-y-4">
            {problems.map((problem, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-deep-blue" />
                <span className="text-text-dark">{problem}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </MotionSection>
  )
}
