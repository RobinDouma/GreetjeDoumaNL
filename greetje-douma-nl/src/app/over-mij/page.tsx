import { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Over Mij - Greetje Douma',
  description: 'Leer meer over Greetje Douma, Orthomoleculair Therapeut in Friesland.',
  keywords: 'greetje douma, over mij, orthomoleculair therapeut, voedingsadviseur',
  openGraph: {
    title: 'Over Mij - Greetje Douma',
    description: 'Leer meer over Greetje Douma en haar missie',
    type: 'website',
  },
};

export default function AboutPage() {
  const certifications = [
    'Orthomoleculair voedingscoach',
    'Medische basiskennis',
    'Gewichtsbeheersing',
    'Vrouw en Hormonen',
    'Themadagen over o.a. Schildklier en Bijnier',
    'Epigenetisch therapeut'
  ];

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-linear-to-br from-emerald-50 to-green-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900">Wie ben ik?</h1>
            <p className="text-xl text-gray-600 mt-4">Greetje Douma - Orthomoleculair Therapeut Friesland</p>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <p className="text-lg text-gray-700 mb-4">
                Ik ben Greetje Douma, woon in Burgum en heb al jarenlang een passie voor voeding. Gezonde voeding, biologisch, zo vers mogelijk en zonder toevoegingen. Wat dit voor een mens kan betekenen boeit mij enorm. Ik was er namelijk altijd al van overtuigd dat voeding een grote invloed heeft op de balans in het lichaam.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Inmiddels weet ik ook dat dit zo is. Het zit in het verschil tussen vullen of voeden.
              </p>
            </div>

            <div className="bg-emerald-50 p-8 rounded-lg mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Mijn persoonlijke reis</h3>
              <p className="text-gray-700 mb-4">
                Dit heb ik natuurlijk in mijn eigen leven ook wel gemerkt. Ben al van jongs af aan bekend met darmproblematiek en sinds jaren heb ik last van een te traag werkende schildklier. Vroeger legde ik daar nooit de link met voeding, maar sinds ik daar meer over leer en mij er in verdiep zie en merk ik die verbanden wel. En merk ik ook duidelijk verschil met hoe ik mij nu voel ten opzichte van toen ik niet zo op mijn voeding lette.
              </p>
              <p className="text-gray-700">
                Tot augustus 2017 werkte ik in de financiële wereld en bleef mijn passie op een zacht pitje sudderen. Toen mijn functie verviel en ik rond moest kijken wat ik wilde gaan doen besloot ik vrij snel om mij om te gaan scholen tot orthomoleculair therapeut. Van mijn passie mijn beroep maken, dat leek mij wel wat. Ik vind het belangrijk dat mensen weten dat ze zelf invloed kunnen hebben op hun welzijn.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Mijn opleidingen</h3>
              <p className="text-gray-700 mb-6">
                Ik ben van start gegaan met de opleiding Medische basiskennis en Orthomoleculair voedingscoach. Voor mij was dit het begin van een ontzettend boeiende weg. En ook een weg die zeer verslavend is, steeds meer willen weten over hoe een lichaam werkt en wat je daar voor invloed op kunt uitoefenen.
              </p>
              <p className="text-gray-700 mb-6 font-semibold">
                Inmiddels heb ik dan ook behoorlijk wat opleidingen en bijscholingen gedaan:
              </p>
              <ul className="grid md:grid-cols-2 gap-4 mb-8">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-emerald-600 mr-3 font-bold">•</span>
                    <span className="text-gray-700">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-linear-to-br from-emerald-50 to-green-50 p-12 rounded-lg mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Mijn missie</h3>
              <p className="text-lg text-gray-700">
                Het is mijn missie om vrouwen gezond, stralend en energiek ouder te laten worden. Mijn rol is om daarbij praktische adviezen te geven, persoonlijke aandacht en zorgen voor een positieve balans.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gray-50 p-8 rounded-lg">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Wat ik voor je kan doen</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-3 font-bold">✓</span>
                    <span>Voedingsadvisering op maat</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-3 font-bold">✓</span>
                    <span>Holistische benadering</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-3 font-bold">✓</span>
                    <span>Ondersteuning bij gezondheidsklachten</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-3 font-bold">✓</span>
                    <span>Persoonlijke begeleiding</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white border-2 border-emerald-600 p-8 rounded-lg">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Wil je me beter leren kennen?</h4>
                <p className="text-gray-700 mb-6">
                  Ik bied graag een vrijblijvend kennismakingsgesprek aan. Hierin kunnen we kijken of we goed bij elkaar passen en hoe ik je kan helpen.
                </p>
                <a 
                  href="/kennismaken" 
                  className="inline-block bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition"
                >
                  Kennismaken
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
