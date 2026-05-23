"use client"

import { motion } from "framer-motion"
import { Mail, MapPin } from "lucide-react"
import ContactForm from "@/components/ContactForm"

export default function KontaktPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-16 pt-28 md:pt-36">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full opacity-10 blur-[120px]"
            style={{ background: "radial-gradient(circle, #DC2626, transparent)" }}
            animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full opacity-10 blur-[100px]"
            style={{ background: "radial-gradient(circle, #38BDF8, transparent)" }}
            animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <div className="container-site relative">
          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-light-blue">
              Kontakt
            </span>
            <h1 className="text-2xl font-bold text-white md:text-3xl lg:text-4xl">
              Lassen Sie uns sprechen
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-gray-400">
              Vereinbaren Sie ein kostenloses Erstgespräch. Wir analysieren Ihren Prozess und zeigen Ihnen, was
              Automatisierung bei Ihnen bewirken kann.
            </p>
          </motion.div>
        </div>
      </section>
      <section className="section-padding bg-light-bg">
        <div className="container-site">
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-5">
            <div className="md:col-span-3">
              <ContactForm />
            </div>
            <motion.div
              className="md:col-span-2"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="rounded-xl border border-card-border bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-lg font-semibold text-text-dark">Kontaktinformationen</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="inline-flex rounded-lg bg-gradient-to-br from-deep-blue to-light-blue p-2 text-white shadow-lg">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">E-Mail</p>
                      <a
                        href="mailto:kontakt@nextquest.de"
                        className="text-sm text-deep-blue transition-colors hover:text-light-blue"
                      >
                        kontakt@nextquest.de
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="inline-flex rounded-lg bg-gradient-to-br from-deep-blue to-light-blue p-2 text-white shadow-lg">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">Standort</p>
                      <p className="text-sm text-text-dark">Stuttgart</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="inline-flex rounded-lg bg-gradient-to-br from-deep-blue to-light-blue p-2 text-white shadow-lg">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">Telefon</p>
                      <p className="text-sm text-muted">[Telefon ergänzen]</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
