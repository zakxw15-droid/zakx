"use client"

import { motion } from "framer-motion"
import SectionHeader from "./SectionHeader"
import MotionSection from "./MotionSection"

export default function SolutionSection() {
  return (
    <MotionSection className="section-padding bg-white" delay={0.1}>
      <div className="container-site">
        <SectionHeader
          badge="Lösung"
          title="AutoFlow verbindet bestehende Systeme, statt sie zu ersetzen."
        />
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <p className="text-base leading-relaxed text-muted md:text-lg">
            Wir analysieren einen klaren Prozess, automatisieren die wiederkehrenden Schritte und bauen eine Lösung, die
            zu Ihrer vorhandenen IT passt. Wenn APIs vorhanden sind, nutzen wir sie. Wenn nicht, arbeiten wir mit RPA,
            UI-Automation, Dokumentenerkennung und Microsoft Power Platform.
          </p>
        </motion.div>
      </div>
    </MotionSection>
  )
}
