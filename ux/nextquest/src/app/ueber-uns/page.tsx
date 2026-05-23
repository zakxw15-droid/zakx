"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import ContactCTA from "@/components/ContactCTA"
import { teamMembers, companyStory } from "@/data/team"
import { useTilt } from "@/hooks/useTilt"

function TeamCard({ member, index }: { member: typeof teamMembers[0]; index: number }) {
  const [ref, tiltProps] = useTilt({ maxTilt: 6, scale: 1.02 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <div
        ref={ref}
        {...tiltProps}
        className="group cursor-pointer rounded-xl border border-card-border bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-deep-blue/5"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <div
          className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-deep-blue to-light-blue text-sm font-bold text-white shadow-lg transition-all duration-300 group-hover:scale-110"
          style={{ transform: "translateZ(30px)" }}
        >
          {member.role.charAt(0)}
        </div>
        <h3 className="mb-2 text-base font-semibold text-text-dark" style={{ transform: "translateZ(20px)" }}>
          {member.role}
        </h3>
        <p className="text-sm leading-relaxed text-muted" style={{ transform: "translateZ(10px)" }}>
          {member.description}
        </p>
      </div>
    </motion.div>
  )
}

export default function UeberUnsPage() {
  const storyParagraphs = companyStory.split("\n\n")

  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-16 pt-28 md:pt-36">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full opacity-10 blur-[120px]"
            style={{ background: "radial-gradient(circle, #38BDF8, transparent)" }}
            animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <div className="container-site relative">
          <SectionHeader
            badge="Über uns"
            title="Kompakt, pragmatisch, aus Stuttgart."
            subtitle="Wir sind ein kleines, fokussiertes Gründerteam – mit kurzen Wegen, schnellen Entscheidungen und hands-on-Mentalität."
            light
          />
        </div>
      </section>
      <section className="section-padding bg-light-bg">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <motion.div
              className="mb-12 rounded-xl border border-card-border bg-white p-8 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {storyParagraphs.map((paragraph, i) => (
                <p key={i} className="mb-4 text-base leading-relaxed text-text-dark last:mb-0">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <div className="mb-8 text-center">
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-deep-blue">
                Team
              </span>
              <h2 className="text-2xl font-bold md:text-3xl">Unser Team</h2>
            </div>

            <div className="mb-12 grid gap-4 sm:grid-cols-2">
              {teamMembers.map((member, i) => (
                <TeamCard key={i} member={member} index={i} />
              ))}
            </div>

            <motion.div
              className="rounded-xl border border-card-border bg-white p-6 shadow-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-3">
                <div className="inline-flex rounded-lg bg-gradient-to-br from-deep-blue to-light-blue p-2.5 text-white shadow-lg">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-dark">Standort Stuttgart</p>
                  <p className="text-sm text-muted">
                    Wir arbeiten deutschlandweit – vor Ort im Großraum Stuttgart oder remote.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="mt-10 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <Link
                href="/kontakt"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-deep-blue to-light-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-deep-blue/20 transition-all hover:shadow-xl hover:shadow-deep-blue/30"
              >
                Uns kennenlernen
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  )
}
