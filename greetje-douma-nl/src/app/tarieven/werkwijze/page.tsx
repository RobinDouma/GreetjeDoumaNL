import { Metadata } from 'next';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Aanbod & Tarieven - Greetje Douma',
  description: 'Ontdek de pakketten en diensten van Greetje Douma. Van basisscreening tot voedingsadvisering en hormoonprofielen.',
  keywords: 'voedingsadvisering, oervoeding, hormoonprofiel, darmonderzoek, pakketten, tarieven',
  openGraph: {
    title: 'Aanbod & Tarieven - Greetje Douma',
    description: 'Bekijk onze pakketten en diensten voor voedingsadvisering en gezondheid.',
    type: 'website',
    url: 'https://www.greetjedouma.nl/tarieven/werkwijze/',
  },
};

export default function ServicesPage() {
  const packages = [
    {
      name: 'Basic',
      price: '€319,-',
      features: [
        'Kennismaking',
        'Intake & voedingsadvies*',
        'Kookboek',
        'Vervolgafspraken**',
        'Wekelijks contact via WhatsApp',
        'Tweewekelijkse tips en recepten',
        'Basisscreening darm',
        'Analyse onderzoek',
      ]
    },
    {
      name: 'Medium',
      price: '€595,-',
      features: [
        'Kennismaking',
        'Intake & voedingsadvies*',
        'Kookboek',
        'Vervolgafspraken**',
        'Wekelijks contact via WhatsApp',
        'Tweewekelijkse tips en recepten',
        'Basisscreening darm',
        'Analyse onderzoek',
        'Hormoonprofiel onderzoek',
      ]
    },
    {
      name: 'Premium',
      price: '€718,-',
      features: [
        'Kennismaking',
        'Intake & voedingsadvies*',
        'Kookboek',
        'Vervolgafspraken**',
        'Wekelijks contact via WhatsApp',
        'Tweewekelijkse tips en recepten',
        'Basisscreening darm',
        'Analyse onderzoek',
        'Hormoonprofiel onderzoek',
        'Extra suppletie advies',
      ]
    }
  ];

  const process = [
    {
      number: '1',
      title: 'Informatie',
      description: 'Voordat je bij mij op afspraak komt heb ik jou een voedingsdagboek gestuurd waarin je een week gaat bijhouden wat je eet en drinkt. En een tijdslijn medisch dossier waar jij de medische zaken die hebben gespeeld in jouw leven vermeld.'
    },
    {
      number: '2',
      title: 'Analyse',
      description: 'Op basis van wat je hebt ingevuld ga ik analyseren waar mogelijk tekorten aan voedingsstoffen zijn ontstaan of waar handigere keuzes te maken zijn.'
    },
    {
      number: '3',
      title: 'Kennismaking en Intake',
      description: 'Dan volgt het intakegesprek, wat meestal anderhalf uur duurt. In dit gesprek staan we uitgebreid stil bij jouw klachten en wat jouw doelen zijn.'
    },
    {
      number: '4',
      title: 'Behandelplan en voedingsadvies op maat',
      description: 'Na dit intakegesprek krijg je van mij een behandelplan en voedingsadvies. Daarmee ga je aan de slag met de aanpassing in jouw voeding.'
    },
    {
      number: '5',
      title: 'Vervolgafspraken',
      description: 'Tijdens de vervolgconsulten bespreken we de voortgang. Het is mogelijk dat ik dan supplementen ga adviseren of een andere interventie.'
    },
    {
      number: '6',
      title: 'Persoonlijk contact',
      description: 'Naast deze gesprekken hebben we ook regelmatig contact via Whatsapp. Ik ben een voorstander van persoonlijk contact en begeleiding.'
    },
    {
      number: '7',
      title: 'Afsluiting',
      description: 'Na afloop van een traject kijken we of de doelen die jij had gesteld zijn behaald of dat er nog iets is waar meer aandacht voor nodig is.'
    }
  ];

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-emerald-50 to-green-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Voel je gezonder met Greetje Douma
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl">
              Ontdek mijn aanbod met verschillende pakketten en onderzoeken speciaal voor jou samengesteld.
            </p>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-8">Basisscreening darm</h2>
                <p className="text-gray-600 mb-4">
                  Meten is weten. Soms kan het goed zijn om een ontlasting onderzoek te laten uitvoeren. Je weet dan precies hoe het er voor staat in de darm.
                </p>
                <p className="text-gray-600 mb-4">
                  De 'Basisscreening darm' is een zeer uitgebreid onderzoek pakket, dat is samengesteld uit meerdere onderzoeken.
                </p>
                <p className="text-gray-600">
                  Zo wordt er gekeken naar spijsvertering, pH (zuurgraad), hoe ziet de darmflora eruit, is er geen sprake van overgroei van 'slechte' bacteriën. Verder wordt nog gecheckt op de aanwezigheid van gisten en schimmels en ontstekingsmarkers.
                </p>
              </div>
              <div className="bg-gray-100 rounded-lg overflow-hidden h-96 flex items-center justify-center">
                <Image
                  src="/orthomoleculair-therapeut-friesland.jpg"
                  alt="Greetje Douma - Orthomoleculair Therapeut"
                  width={400}
                  height={300}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-gray-100 rounded-lg overflow-hidden h-96 flex items-center justify-center order-last md:order-first">
                <Image
                  src="/avatar-placeholder.svg"
                  alt="Hormoonprofiel vrouw"
                  width={300}
                  height={300}
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-8">Groot hormoonprofiel vrouw</h2>
                <p className="text-gray-600 mb-4">
                  Bij deze test worden de hormonen oestradiol, progesteron, testosteron en DHEA gemeten in speeksel.
                </p>
                <p className="text-gray-600 mb-4">
                  Aanleiding voor het inzetten van deze test kunnen onder andere zijn:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <Image src="/checkmark.svg" alt="check" width={20} height={20} className="flex-shrink-0" />
                    Duizeligheid en slapte
                  </li>
                  <li className="flex items-center gap-2">
                    <Image src="/checkmark.svg" alt="check" width={20} height={20} className="flex-shrink-0" />
                    Krachtverlies en vermoeidheid
                  </li>
                  <li className="flex items-center gap-2">
                    <Image src="/checkmark.svg" alt="check" width={20} height={20} className="flex-shrink-0" />
                    PMS-klachten en huidklachten
                  </li>
                  <li className="flex items-center gap-2">
                    <Image src="/checkmark.svg" alt="check" width={20} height={20} className="flex-shrink-0" />
                    Vruchtbaarheidsproblemen en overgangsproblemen
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Packages */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Pakketten</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {packages.map((pkg, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-8 flex flex-col">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{pkg.name}</h3>
                  <div className="text-4xl font-bold text-emerald-600 mb-8">{pkg.price}</div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Image src="/oervoeding-check.svg" alt="check" width={20} height={20} className="flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a 
                    href="/kennismaken"
                    className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition text-center"
                  >
                    Kennismaken
                  </a>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 rounded-lg shadow">
              <p className="text-gray-600 mb-4">
                <strong>*Tijdens de intake:</strong> gaan we de ingevulde formulieren door en waar nodig stel ik aanvullende vragen. Na de intake krijg je van mij een behandelplan met voedingsadvies.
              </p>
              <p className="text-gray-600">
                <strong>**De vervolgafspraken:</strong> zijn twee afspraken van een uur en twee afspraken van een half uur
              </p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Werkwijze</h2>
            <div className="space-y-8">
              {process.map((step, index) => (
                <div key={index} className="flex gap-8 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-emerald-600 text-white font-bold text-lg">
                      {step.number}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <a 
                href="/kennismaken"
                className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition"
              >
                Kennismaken
              </a>
            </div>
          </div>
        </section>

        {/* Key Benefits */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Bij Greetje Douma krijg jij</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                'Persoonlijke aandacht',
                'Op maat gemaakt behandelplan met voedingsadvies',
                'Op maat gemaakt suppletie advies',
                'Holistische kijk op gezondheid',
                'Gedreven met gedegen kennis',
                'Regelmatig contact en begeleiding',
              ].map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <Image src="/oervoeding-check.svg" alt="check" width={24} height={24} className="flex-shrink-0" />
                  <p className="text-gray-700 font-semibold">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
