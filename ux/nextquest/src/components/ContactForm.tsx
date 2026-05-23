"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CheckCircle, Send } from "lucide-react"

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}
    if (!form.name.trim()) newErrors.name = "Name ist erforderlich"
    if (!form.email.trim()) newErrors.email = "E-Mail ist erforderlich"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Ungültiges E-Mail-Format"
    if (!form.message.trim()) newErrors.message = "Nachricht ist erforderlich"
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return
    setSubmitted(true)
    setForm({ name: "", email: "", company: "", message: "" })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-card-border bg-white p-6 shadow-sm md:p-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center gap-2 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700"
        >
          <CheckCircle className="h-4 w-4 shrink-0" />
          Vielen Dank! Ihre Nachricht wurde gesendet. Wir melden uns zeit bei Ihnen.
        </motion.div>
      )}
      <div className="mb-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-text-dark">
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            maxLength={100}
            className="w-full rounded-lg border border-card-border bg-light-bg px-4 py-2.5 text-sm text-text-dark placeholder-muted outline-none transition-all focus:border-deep-blue focus:ring-2 focus:ring-deep-blue/10"
            placeholder="Ihr Name"
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-text-dark">
            E-Mail *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            maxLength={200}
            className="w-full rounded-lg border border-card-border bg-light-bg px-4 py-2.5 text-sm text-text-dark placeholder-muted outline-none transition-all focus:border-deep-blue focus:ring-2 focus:ring-deep-blue/10"
            placeholder="ihre@email.de"
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>
      <div className="mb-5">
        <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-text-dark">
          Unternehmen
        </label>
        <input
          id="company"
          name="company"
          type="text"
          value={form.company}
          onChange={handleChange}
          maxLength={200}
          className="w-full rounded-lg border border-card-border bg-light-bg px-4 py-2.5 text-sm text-text-dark placeholder-muted outline-none transition-all focus:border-deep-blue focus:ring-2 focus:ring-deep-blue/10"
          placeholder="Ihr Unternehmen"
        />
      </div>
      <div className="mb-6">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-text-dark">
          Nachricht *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          maxLength={5000}
          className="w-full resize-none rounded-lg border border-card-border bg-light-bg px-4 py-2.5 text-sm text-text-dark placeholder-muted outline-none transition-all focus:border-deep-blue focus:ring-2 focus:ring-deep-blue/10"
          placeholder="Beschreiben Sie kurz Ihr Anliegen..."
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
      </div>
      <motion.button
        type="submit"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-deep-blue to-light-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-deep-blue/20 transition-all hover:shadow-xl hover:shadow-deep-blue/30"
      >
        <Send className="h-4 w-4" />
        Nachricht senden
      </motion.button>
    </motion.form>
  )
}
