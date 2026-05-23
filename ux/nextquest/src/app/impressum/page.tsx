import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Impressum",
}

export default function ImpressumPage() {
  return (
    <>
      <section className="bg-navy pb-16 pt-28 md:pt-36">
        <div className="container-site">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-light-blue">
              Rechtliches
            </span>
            <h1 className="text-2xl font-bold text-white md:text-3xl lg:text-4xl">Impressum</h1>
          </div>
        </div>
      </section>
      <section className="section-padding bg-light-bg">
        <div className="container-site">
          <div className="mx-auto max-w-2xl">
            <div className="rounded-xl border border-card-border bg-white p-8 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-text-dark">Angaben gemäß § 5 TMG</h2>
              <div className="space-y-6 text-sm leading-relaxed text-text-dark">
                <div>
                  <p className="font-semibold">NextQuest UG</p>
                  <p>[Adresse ergänzen]</p>
                  <p>Stuttgart</p>
                </div>
                <div>
                  <p className="font-semibold">Vertreten durch</p>
                  <p>Geschäftsführer: [Name ergänzen]</p>
                </div>
                <div>
                  <p className="font-semibold">Kontakt</p>
                  <p>E-Mail: kontakt@nextquest.de</p>
                  <p>Telefon: [Telefon ergänzen]</p>
                </div>
                <div>
                  <p className="font-semibold">Handelsregister</p>
                  <p>Handelsregister: [ergänzen]</p>
                  <p>Registergericht: [ergänzen]</p>
                </div>
                <div>
                  <p className="font-semibold">Umsatzsteuer-ID</p>
                  <p>USt-ID: [ergänzen]</p>
                </div>

                <div className="mt-8 border-t border-card-border pt-6">
                  <h3 className="mb-3 text-lg font-semibold text-text-dark">Haftungsausschluss</h3>
                  <p className="mb-4">
                    Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt erstellt. Für die Richtigkeit,
                    Vollständigkeit und Aktualität der Inhalte übernehmen wir jedoch keine Gewähr.
                  </p>
                  <p>
                    Diese Seite ist ein Platzhalter und muss vor Veröffentlichung rechtlich geprüft und vervollständigt
                    werden.
                  </p>
                </div>

                <div className="mt-6 rounded-lg bg-amber-50 px-4 py-3 text-xs text-amber-700">
                  <strong>Hinweis:</strong> Dieses Impressum ist ein Platzhalter. Die genannten Daten (Adresse,
                  Geschäftsführer, Handelsregister, USt-ID) müssen vor Veröffentlichung ergänzt und rechtlich geprüft
                  werden.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
