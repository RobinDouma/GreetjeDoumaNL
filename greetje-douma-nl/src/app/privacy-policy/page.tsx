import { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Privacybeleid - Greetje Douma',
  description: 'Lees ons privacybeleid. Hoe gaan we met jouw persoonsgegevens om?',
  keywords: 'privacy, gegevens, gdpr',
  robots: 'noindex', // Don\'t index legal pages
  openGraph: {
    title: 'Privacybeleid - Greetje Douma',
    description: 'Privacybeleid van Greetje Douma',
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-linear-to-br from-emerald-50 to-green-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900">Privacybeleid</h1>
            <p className="text-xl text-gray-600 mt-4">
              Hoe gaan we om met jouw persoonsgegevens?
            </p>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="mx-auto max-w-4xl prose prose-lg text-gray-700">
            <h2 className="text-3xl font-bold text-gray-900 mt-0 mb-6">Uw persoonsgegevens</h2>
            
            <p>
              De volgende persoonsgegevens worden door Orthomoleculair Therapeut Friesland Greetje Douma geregistreerd:
            </p>
            
            <ul className="list-disc list-inside space-y-2">
              <li>Naam</li>
              <li>Adres</li>
              <li>Postcode</li>
              <li>Woonplaats</li>
              <li>Telefoonnummer(s)</li>
              <li>E-mailadres</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Waarvoor gebruiken we uw gegevens?</h2>
            
            <p>
              Verstrekte persoonsgegevens worden gebruikt ten behoeve van:
            </p>
            
            <ul className="list-disc list-inside space-y-2">
              <li>Cliëntenadministratie</li>
              <li>Facturatie</li>
              <li>Interne correspondentie</li>
              <li>Telefonisch of per e-mail contact op uw verzoek</li>
              <li>Het verzenden van informatieve e-mails (met uw toestemming)</li>
              <li>Het uitvoeren van gesloten overeenkomsten</li>
              <li>Het houden van consulten</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Hoe lang bewaren we uw gegevens?</h2>
            
            <p>
              Uw persoonsgegevens worden niet langer bewaard dan strikt nodig is voor het realiseren van de doelen waarvoor uw gegevens worden verzameld. Uw gegevens worden niet langer dan één jaar bewaard na afloop van het laatste contact.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Uw rechten</h2>
            
            <p>
              U heeft het recht om uw persoonsgegevens in te zien, te corrigeren of te verwijderen. U kunt een verzoek indienen via:
            </p>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 my-6">
              <p className="font-semibold text-gray-900 mb-3">Contactgegevens:</p>
              <p>
                E-mail: <a href="mailto:info@greetjedouma.nl" className="text-emerald-600 hover:text-emerald-700">info@greetjedouma.nl</a><br />
                Telefoon: <a href="tel:+31651867063" className="text-emerald-600 hover:text-emerald-700">06 51 86 70 63</a><br />
                Adres: De Boek 15, 9251 NK Burgum
              </p>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Veiligheid</h2>
            
            <p>
              Wij hebben adequate beveiligingsmaatregelen getroffen om uw persoonsgegevens te beschermen tegen verlies, diefstal en ongeautoriseerde toegang, wijziging en openbaarmaking. Al onze medewerkers en verwerkers van persoonsgegevens zijn gebonden aan vertrouwelijkheid.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Contactformulier</h2>
            
            <p>
              Als u via ons contactformulier met ons in contact komt, worden uw gegevens gebruikt om uw vraag te beantwoorden. Wij zullen uw gegevens niet voor ander doeleinden gebruiken dan waarvoor u deze heeft verstrekt.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Links naar andere websites</h2>
            
            <p>
              Onze website bevat links naar andere websites. Wij zijn niet verantwoordelijk voor het privacybeleid van deze externe sites. Wij raden u aan het privacybeleid van deze websites te raadplegen voordat u uw persoonsgegevens verstrekt.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Wijzigingen in ons privacybeleid</h2>
            
            <p>
              Wij behouden ons het recht voor dit privacybeleid op elk moment te wijzigen. Wijzigingen zullen op deze pagina bekend worden gemaakt. Wij raden u aan dit privacybeleid regelmatig te raadplegen voor eventuele wijzigingen.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Klachten</h2>
            
            <p>
              Heeft u een klacht over hoe wij met uw persoonsgegevens omgaan? Neem dan contact met ons op via:
            </p>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 my-6">
              <p className="font-semibold text-gray-900 mb-3">Contact:</p>
              <p>
                E-mail: <a href="mailto:info@greetjedouma.nl" className="text-emerald-600 hover:text-emerald-700">info@greetjedouma.nl</a><br />
                Telefoon: <a href="tel:+31651867063" className="text-emerald-600 hover:text-emerald-700">06 51 86 70 63</a>
              </p>
              <p className="mt-4 text-sm">
                U kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens (AP) op www.autoriteitpersoonsgegevens.nl
              </p>
            </div>

            <p className="text-sm text-gray-600 mt-12 italic">
              Laatst bijgewerkt: juni 2026
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
