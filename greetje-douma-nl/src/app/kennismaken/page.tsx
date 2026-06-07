import { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Kennismaken - Greetje Douma',
  description: 'Leer Greetje Douma kennen. Maak een afspraak voor een gratis kennismakingsgesprek en intake consult.',
  keywords: 'kennismaken, intake, consult, afspraak, voedingsadvisering',
  openGraph: {
    title: 'Kennismaken - Greetje Douma',
    description: 'Maak je eerste afspraak voor een kennismakingsgesprek.',
    type: 'website',
    url: 'https://www.greetjedouma.nl/kennismaken/',
  },
};

export default function KennismakenPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-emerald-50 to-green-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Kennismaken met Greetje Douma
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl">
              Ben je klaar voor een gezondere leefstijl? Laten we elkaar kennen.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Neem contact met mij op</h2>
            
            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Directe contact</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Telefoonnummer</h4>
                    <a 
                      href="tel:+31651867063"
                      className="text-emerald-600 hover:text-emerald-700 text-lg font-semibold"
                    >
                      06 51 86 70 63
                    </a>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">E-mailadres</h4>
                    <a 
                      href="mailto:info@greetjedouma.nl"
                      className="text-emerald-600 hover:text-emerald-700 text-lg font-semibold"
                    >
                      info@greetjedouma.nl
                    </a>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Adres</h4>
                    <p className="text-gray-600">
                      De Boek 15<br />
                      9251 NK Burgum<br />
                      Nederland
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Eerste stap</h3>
                <div className="bg-emerald-50 p-8 rounded-lg">
                  <ol className="space-y-4">
                    <li className="flex gap-4">
                      <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-emerald-600 text-white font-bold">
                        1
                      </div>
                      <p className="text-gray-700">
                        <strong>Bel of mail me:</strong> Neem contact op om een afspraak in te plannen
                      </p>
                    </li>
                    <li className="flex gap-4">
                      <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-emerald-600 text-white font-bold">
                        2
                      </div>
                      <p className="text-gray-700">
                        <strong>Maak een afspraak:</strong> We spreken af op een moment dat goed voor je uitkomt
                      </p>
                    </li>
                    <li className="flex gap-4">
                      <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-emerald-600 text-white font-bold">
                        3
                      </div>
                      <p className="text-gray-700">
                        <strong>Ontvang voedingsdagboek:</strong> Voor je afspraak stuur ik je een voedingsdagboek
                      </p>
                    </li>
                    <li className="flex gap-4">
                      <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-emerald-600 text-white font-bold">
                        4
                      </div>
                      <p className="text-gray-700">
                        <strong>Intake gesprek:</strong> We starten met een uitgebreid intakegesprek
                      </p>
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            {/* What to Expect */}
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-12 rounded-lg mb-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Wat mag je verwachten?</h3>
              <div className="space-y-4 text-gray-700">
                <p>
                  <strong className="text-emerald-700">Persoonlijke aandacht:</strong> Ik neem de tijd om je echt te luisteren en je situatie goed te begrijpen.
                </p>
                <p>
                  <strong className="text-emerald-700">Grondige analyse:</strong> Op basis van jouw voedingsdagboek en medische voorgeschiedenis maak ik een gedetailleerde analyse.
                </p>
                <p>
                  <strong className="text-emerald-700">Praktisch advies:</strong> Je krijgt concrete, praktische aanbevelingen die je direct kunt gaan toepassen.
                </p>
                <p>
                  <strong className="text-emerald-700">Ondersteuning:</strong> Ik begeleid je niet alleen met goede adviezen, maar ook met regelmatig contact en motivatie.
                </p>
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Veel gestelde vragen</h3>
              <div className="space-y-6">
                <div className="border-l-4 border-emerald-600 pl-6 py-2">
                  <h4 className="font-bold text-gray-900 mb-2">Hoe lang duurt het intakegesprek?</h4>
                  <p className="text-gray-600">Het intakegesprek duurt meestal ongeveer 1,5 uur. Dit geeft me voldoende tijd om je goed te leren kennen en alle details door te nemen.</p>
                </div>
                <div className="border-l-4 border-emerald-600 pl-6 py-2">
                  <h4 className="font-bold text-gray-900 mb-2">Wat als ik niet in Burgum woon?</h4>
                  <p className="text-gray-600">Consultatie kan ook online plaatsvinden via videocall. Dit biedt dezelfde kwaliteit van begeleiding.</p>
                </div>
                <div className="border-l-4 border-emerald-600 pl-6 py-2">
                  <h4 className="font-bold text-gray-900 mb-2">Kan ik zelf mijn moment kiezen?</h4>
                  <p className="text-gray-600">Ja, we spreken altijd af op een moment dat goed voor jou uitkomt. Ik ben flexibel in het inplannen.</p>
                </div>
                <div className="border-l-4 border-emerald-600 pl-6 py-2">
                  <h4 className="font-bold text-gray-900 mb-2">Hoe worden de kosten betaald?</h4>
                  <p className="text-gray-600">Particuliere cliënten betalen direct na de dienstverlening. Bedrijven kunnen via declaratie betalen. Neem contact op voor meer informatie.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Klaar voor verandering?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Neem nu contact met mij op. Ik help je graag op weg naar een gezondere en fitter leven.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+31651867063"
                className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition"
              >
                Bel nu: 06 51 86 70 63
              </a>
              <a 
                href="mailto:info@greetjedouma.nl"
                className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold border-2 border-emerald-600 hover:bg-emerald-50 transition"
              >
                Mail mij
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
