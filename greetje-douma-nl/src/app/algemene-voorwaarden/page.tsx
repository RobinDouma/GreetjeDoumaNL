import { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Algemene Voorwaarden - Greetje Douma',
  description: 'Lees de algemene voorwaarden voor diensten van Orthomoleculair Therapeut Friesland Greetje Douma.',
  keywords: 'voorwaarden, algemeen, juridisch, service',
  robots: 'noindex', // Don't index legal pages in search
  openGraph: {
    title: 'Algemene Voorwaarden - Greetje Douma',
    description: 'Algemene voorwaarden voor diensten van Greetje Douma',
    type: 'website',
  },
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-linear-to-br from-emerald-50 to-green-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900">Algemene Voorwaarden</h1>
            <p className="text-xl text-gray-600 mt-4">
              Orthomoleculair Therapeut Friesland - Greetje Douma
            </p>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="mx-auto max-w-4xl prose prose-lg">
            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Artikel 1. Definities</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>De therapeut: Orthomoleculair Therapeut Friesland Greetje Douma</li>
              <li>De patiënt/cliënt: de wederpartij van therapeut</li>
              <li>Incidentele diensten: losse verrichtingen op verzoek van cliënt</li>
              <li>Traject: een overeenkomst betreffende meerdere losse verrichtingen gedurende langere tijd</li>
            </ol>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Artikel 2. Algemeen</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>Deze voorwaarden gelden voor iedere aanbieding, dienst of overeenkomst tussen therapeut en cliënt</li>
              <li>De cliënt is een ieder die goederen en/of diensten afneemt van therapeut</li>
              <li>Door middel van het maken van een afspraak telefonisch, persoonlijk of per mail verklaart de cliënt zich akkoord met deze algemene voorwaarden</li>
              <li>Therapeut behoudt zich het recht voor om te allen tijde deze voorwaarden te wijzigen</li>
            </ol>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Artikel 3. Toepasselijkheid</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>Op alle overeenkomsten zijn uitsluitend deze Algemene Voorwaarden van toepassing</li>
              <li>Acceptatie van een prijsafspraak houdt in dat de cliënt de toepassing van deze voorwaarden heeft aanvaard</li>
              <li>Afwijkingen zullen slechts van kracht zijn indien schriftelijk door de therapeut bevestigd</li>
            </ol>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Artikel 4. Totstandkoming Overeenkomst</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>Een overeenkomst kan betrekking hebben op een traject of losse verrichtingen</li>
              <li>Een overeenkomst komt tot stand door mondelinge of schriftelijke acceptatie van de prijsafspraak door de cliënt</li>
              <li>Wijzigingen van de overeenkomst komen slechts tot stand na bevestiging door beide partijen</li>
            </ol>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Artikel 5. Duur Overeenkomst en Ontbinding</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>De overeenkomst wordt aangegaan voor de duur van een traject of losse verrichtingen</li>
              <li>Na afloop kan de overeenkomst in overleg tussen beide partijen worden verlengd</li>
              <li>Ieder der partijen is gerechtigd de overeenkomst te ontbinden bij aangetekende brief</li>
            </ol>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Artikel 6. Annulering</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>Annulering van afspraken dient uiterlijk 24 uur vóór het afgesproken tijdstip plaats te vinden</li>
              <li>Bij annulering tot 24 uur voor aanvang is de cliënt geen kosten verschuldigd</li>
              <li>Bij annulering binnen 24 uur voor aanvang van een consult is de cliënt 100% van het bedrag verschuldigd</li>
              <li>Bij verschuiving tot 24 uur voor aanvang zijn geen kosten verschuldigd</li>
            </ol>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Artikel 7. Geheimhouding en Dossierbeheer</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>De therapeut zal alle informatie betreffende de cliënt vertrouwelijk behandelen</li>
              <li>Informatie wordt niet aan derden verstrekt, behoudens waar wettelijk verplicht</li>
            </ol>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Artikel 8. Tarieven</h2>
            <p className="text-gray-700">
              De tarieven voor consulten, supplementen en losse verrichtingen zijn gebaseerd op de meest recente tarievenlijst.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Artikel 9. Facturering en Betaling</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>Dienstverlening voor particuliere cliënten dient direct na dienstverlening te worden betaald</li>
              <li>Niet-particuliere cliënten ontvangen via declaratie een factuur</li>
              <li>Betaling dient plaats te vinden binnen 14 dagen na factuurdatum</li>
              <li>Bij overschrijding van betalingstermijn is de cliënt in verzuim</li>
            </ol>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Artikel 10. Aansprakelijkheid</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>Bij uitvoering van diensten is sprake van een inspanningsverplichting</li>
              <li>De therapeut geeft geen medische garantie af en is niet aansprakelijk voor medische complicaties</li>
              <li>De therapeut is niet aansprakelijk voor gevolgschade</li>
              <li>Aansprakelijkheid is beperkt tot het bedrag dat in rekening is gebracht</li>
            </ol>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Artikel 11. Toepasselijk Recht en Geschillen</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>Op deze dienstverlening is Nederlands recht van toepassing</li>
              <li>Bij geschillen is de rechtsbank bevoegd</li>
              <li>Bij klachten zal eerst getracht worden tot een minnelijke oplossing te komen</li>
            </ol>

            <div className="mt-12 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-700">
                <strong>Vestigingsadres:</strong> De Boek 15, 9251 NK Burgum<br />
                <strong>KvK-nummer:</strong> 73507180<br />
                <strong>Telefoon:</strong> 06-51867063<br />
                <strong>E-mail:</strong> Info@greetjedouma.nl
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
