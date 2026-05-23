import Link from "next/link"
import { navLinks } from "@/data/navigation"

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      {/* Decorative gradient */}
      <div className="absolute -top-40 -left-40 h-[300px] w-[300px] rounded-full opacity-5 blur-[100px]"
        style={{ background: "radial-gradient(circle, #38BDF8, transparent)" }}
      />
      <div className="container-site relative py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <img src="/logo.jpg" alt="NextQuest UG" className="h-12 w-auto" />
              <span className="text-lg font-bold tracking-tight text-white">
                Next<span className="text-light-blue">Quest</span>
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-gray-400">
              Pragmatische Automatisierung für den deutschen Mittelstand. Mit Sitz in Stuttgart.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
              Seiten
            </h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-400 transition-colors hover:text-light-blue"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
              Rechtliches
            </h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="/impressum"
                className="text-sm text-gray-400 transition-colors hover:text-light-blue"
              >
                Impressum
              </Link>
              <Link
                href="/datenschutz"
                className="text-sm text-gray-400 transition-colors hover:text-light-blue"
              >
                Datenschutz
              </Link>
            </nav>
            <div className="mt-6">
              <Link
                href="/kontakt"
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-deep-blue to-light-blue px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-deep-blue/20 transition-all hover:shadow-xl"
              >
                Kostenlose Erstberatung
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} NextQuest UG. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  )
}
