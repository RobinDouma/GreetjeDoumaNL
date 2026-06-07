import { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Voetreflexmassage - Greetje Douma',
  description: 'Voetreflexmassage is een natuurgeneeskundige therapie waarbij reflexpunten in de voet worden behandeld.',
  keywords: 'voetreflexmassage, reflextherapie, natuurgeneeskunde, massage',
  openGraph: {
    title: 'Voetreflexmassage - Greetje Douma',
    description: 'Ontdek de voordelen van voetreflexmassage',
    type: 'website',
  },
};

export default function FootReflexPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-linear-to-br from-emerald-50 to-green-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900">Voetreflexmassage</h1>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Wat is voetreflexmassage?</h2>
              <p className="text-lg text-gray-700 mb-4">
                Voetreflexmassage is een eenvoudige, effectieve natuurgeneeskundige therapie en kent een lange geschiedenis. China en India kenden deze behandeling 5000 jaar geleden al. De achterliggende gedachte van deze therapievorm is dat de hele mens in miniatuur terug te vinden is in de voet. Dat zijn de zogenaamde reflexpunten waarmee alle organen en lichaamsdelen zijn verbonden.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Je kunt de massage gebruiken als ontspanningsmassage of inzetten bij specifieke klachten. Hoe dan ook een voetreflexmassage werkt altijd zeer ontspannend. De massage zorgt ervoor dat afvalstoffen beter kunnen worden afgevoerd, er ruimte komt en brengt processen die zich hebben vastgezet weer in beweging. Door de massage komen lichaam en geest tot rust en kun je weer een stap zetten.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 my-12">
              <div className="bg-emerald-50 p-8 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Voordelen van voetreflexmassage</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-3 font-bold">✓</span>
                    <span>Inzetten bij specifieke klachten</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-3 font-bold">✓</span>
                    <span>Afvalstoffen beter kunnen worden afgevoerd</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-3 font-bold">✓</span>
                    <span>Lichaam en geest komen tot rust</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-3 font-bold">✓</span>
                    <span>Zeer ontspannend</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">De beste dokter staat in de keuken</h3>
                <p className="text-gray-700 italic">Chinees gezegde</p>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    Voetreflexmassage kan het beste gecombineerd worden met een gezonde voeding en leefstijl voor optimale resultaten.
                  </p>
                </div>
              </div>
            </div>

            <div className="my-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Wat zeggen onze cliënten?</h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-lg border border-gray-200">
                  <p className="text-gray-700 mb-4">
                    Mijn eerste doel was om een "dip" uit mijn dag te krijgen. Mijn bloeddruk naar beneden krijgen een tweede doel. Beide zijn gelukt. Door samen met Greetje te kijken naar mijn voedingspatroon heb ik de nodige aanpassingen kunnen maken. Bij vragen kon ik altijd een appje sturen of even bellen. Fijn om op deze manier wat steun erbij te hebben. Dankjewel Greetje!
                  </p>
                  <p className="font-semibold text-gray-900">Alie Kingsbergen</p>
                </div>

                <div className="bg-white p-8 rounded-lg border border-gray-200">
                  <p className="text-gray-700 mb-4">
                    Greetje heeft me geweldig geholpen om mijn energiepeil weer op orde te krijgen en gewicht te verliezen. Ze is heel begripvol, neemt echt de tijd en weet je op een fijne ongedwongen manier te motiveren. Greetje is een hele warme en lieve vrouw en helpt je echt verder.
                  </p>
                  <p className="font-semibold text-gray-900">Gerda Van Der Veen</p>
                </div>

                <div className="bg-white p-8 rounded-lg border border-gray-200">
                  <p className="text-gray-700 mb-4">
                    Greetje haar begeleiding vind ik super. Ze geeft goede tips en adviezen en kan goed luisteren. En het werkt gewoon. Ik ben van mijn allergieën af en inmiddels ook een paar kilo lichter. Helemaal blij.
                  </p>
                  <p className="font-semibold text-gray-900">Anna Bosma</p>
                </div>
              </div>
            </div>

            <div className="bg-linear-to-br from-emerald-50 to-green-50 p-12 rounded-lg text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Neem contact op en maak snel een afspraak</h3>
              <p className="text-gray-700 mb-6">
                Interessant! Ben je benieuwd hoe voetreflexmassage voor jou kan werken? Neem dan contact op met Greetje.
              </p>
              <a 
                href="mailto:info@greetjedouma.nl" 
                className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition"
              >
                Contact
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
