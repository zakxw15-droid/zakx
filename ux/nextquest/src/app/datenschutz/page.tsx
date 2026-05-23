import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Datenschutz",
}

export default function DatenschutzPage() {
  return (
    <>
      <section className="bg-navy pb-16 pt-28 md:pt-36">
        <div className="container-site">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-light-blue">
              Rechtliches
            </span>
            <h1 className="text-2xl font-bold text-white md:text-3xl lg:text-4xl">Datenschutzerklärung</h1>
          </div>
        </div>
      </section>
      <section className="section-padding bg-light-bg">
        <div className="container-site">
          <div className="mx-auto max-w-2xl">
            <div className="rounded-xl border border-card-border bg-white p-8 shadow-sm">
              <div className="space-y-6 text-sm leading-relaxed text-text-dark">
                <h2 className="text-xl font-bold">Datenschutz auf einen Blick</h2>

                <h3 className="text-lg font-semibold">Allgemeine Hinweise</h3>
                <p>
                  Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten
                  passiert, wenn Sie diese Website besuchen. Diese Seite ist ein Platzhalter und muss vor
                  Veröffentlichung rechtlich geprüft werden.
                </p>

                <h3 className="text-lg font-semibold">Datenerfassung auf dieser Website</h3>
                <p>
                  <strong>Wer ist verantwortlich?</strong>
                  <br />
                  NextQuest UG
                  <br />
                  [Adresse ergänzen]
                  <br />
                  Stuttgart
                  <br />
                  E-Mail: kontakt@nextquest.de
                </p>

                <p>
                  <strong>Wie erfassen wir Ihre Daten?</strong>
                  <br />
                  Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen, z. B. über das
                  Kontaktformular. Andere Daten werden automatisch beim Besuch der Website durch IT-Systeme erfasst (z.
                  B. IP-Adresse, Browsertyp). Das sind vor allem technische Daten.
                </p>

                <p>
                  <strong>Wofür nutzen wir Ihre Daten?</strong>
                  <br />
                  Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu
                  gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.
                </p>

                <h3 className="text-lg font-semibold">Ihre Rechte</h3>
                <p>
                  Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer
                  gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht auf Berichtigung,
                  Sperrung oder Löschung dieser Daten.
                </p>

                <div className="mt-8 rounded-lg bg-amber-50 px-4 py-3 text-xs text-amber-700">
                  <strong>Hinweis:</strong> Diese Datenschutzerklärung ist ein Platzhalter. Sie muss vor
                  Veröffentlichung rechtlich geprüft und an die tatsächliche Datenverarbeitung angepasst werden.
                  Insbesondere müssen Angaben zu eingesetzten Diensten (z. B. Hosting, Analysetools) ergänzt werden.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
