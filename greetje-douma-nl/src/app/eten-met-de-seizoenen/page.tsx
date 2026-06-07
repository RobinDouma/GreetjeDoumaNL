import { Metadata } from 'next';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Eten met de seizoenen - Greetje Douma',
  description: 'Ontdek welke groenten er elk seizoen beschikbaar zijn en eet gezond met de seizoenen mee.',
  keywords: 'seizoenen, seizoensgroenten, lokale groenten, gezonde voeding',
  openGraph: {
    title: 'Eten met de seizoenen - Greetje Douma',
    description: 'Eet wat er op dat moment dichtbij voor je beschikbaar is',
    type: 'website',
  },
};

const seasonalProduce = {
  lente: {
    april: ['Andijvie', 'Asperge (wit)', 'Bloemkool', 'Boerenkool', 'Broccoli', 'Knoflook (vers)', 'Koolrabi', 'Meiknol', 'Paksoi', 'Postelein', 'Prei', 'Raapstelen', 'Roodloof', 'Selderij', 'Sla', 'Spinazie', 'Ui', 'Venkel', 'Waterkers', 'Witlof', 'Winterwortel'],
    mei: ['Andijvie', 'Asperge (wit)', 'Asperge (groen)', 'Bloemkool', 'Bospeen', 'Knoflook (vers)', 'Koolrabi', 'Meiknol', 'Paksoi', 'Postelein', 'Raapstelen', 'Radijs', 'Roodloof', 'Rucola', 'Selderij', 'Sla', 'Spinazie', 'Spitskool', 'Tomaat', 'Tuinboon', 'Ui', 'Venkel', 'Waterkers', 'Wortelen'],
    juni: ['Andijvie', 'Artisjok', 'Asperge (wit)', 'Asperge (groen)', 'Aubergine', 'Bloemkool', 'Bospeen', 'Doperwt', 'Knoflook (vers)', 'Komkommer', 'Koolrabi', 'Meiknol', 'Paksoi', 'Postelein', 'Prei', 'Peultjes', 'Radijs', 'Rode biet', 'Savooiekool', 'Rettich', 'Roodloof', 'Rucola', 'Selderij', 'Sla', 'Snijbiet', 'Sperzieboon', 'Spinazie', 'Spitskool', 'Tomaat', 'Tuinboon', 'Ui', 'Venkel', 'Waterkers', 'Wortelen']
  },
  zomer: {
    juli: ['Andijvie', 'Artisjok', 'Aubergine', 'Augurk', 'Bleekselderij', 'Bloemkool', 'Bospeen', 'Broccoli', 'Chinese kool', 'Courgette', 'Doperwt', 'Knoflook (vers)', 'Komkommer', 'Koolrabi', 'Meiknol', 'Paksoi', 'Paprika', 'Postelein', 'Peultjes', 'Prei', 'Radijs', 'Rettich', 'Rode biet', 'Rode kool', 'Rucola', 'Savooiekool', 'Selderij', 'Sla', 'Snijbiet', 'Snijbonen', 'Sperzieboon', 'Spinazie', 'Spitskool', 'Sugarsnaps', 'Tomaat', 'Tuinboon', 'Ui', 'Venkel', 'Waterkers', 'Witte kool', 'Wortelen'],
    augustus: ['Andijvie', 'Artisjok', 'Aubergine', 'Augurk', 'Bleekselderij', 'Bloemkool', 'Bospeen', 'Broccoli', 'Courgette', 'Doperwt', 'Knoflook (vers)', 'Knolselderij', 'Komkommer', 'Koolrabi', 'Meiknol', 'Paksoi', 'Paprika', 'Postelein', 'Peultjes', 'Prei', 'Radijs', 'Rettich', 'Rode biet', 'Rode kool', 'Rucola', 'Savooiekool', 'Selderij', 'Sla', 'Snijbiet', 'Snijbonen', 'Sperzieboon', 'Spinazie', 'Spitskool', 'Sugarsnaps', 'Tomaat', 'Tuinboon', 'Ui', 'Venkel', 'Waterkers', 'Witte kool', 'Wortelen'],
    september: ['Andijvie', 'Artisjok', 'Aubergine', 'Augurk', 'Bleekselderij', 'Bloemkool', 'Bospeen', 'Broccoli', 'Knolselderij', 'Komkommer', 'Paksoi', 'Koolrabi', 'Meiknol', 'Paprika', 'Pompoen', 'Postelein', 'Prei', 'Raapstelen', 'Radijs', 'Rammenas', 'Rettich', 'Rode biet', 'Rode kool', 'Rucola', 'Savooiekool', 'Selderij', 'Sla', 'Snijbiet', 'Sperzieboon', 'Spinazie', 'Spitskool', 'Tomaat', 'Ui', 'Venkel', 'Waterkers', 'Witte kool', 'Wortelen']
  },
  herfst: {
    oktober: ['Andijvie', 'Artisjok', 'Aubergine', 'Augurk', 'Bleekselderij', 'Bloemkool', 'Boerenkool', 'Bospeen', 'Broccoli', 'Courgette', 'Knolselderij', 'Koolrabi', 'Meiknol', 'Paksoi', 'Paprika', 'Pompoen', 'Postelein', 'Prei', 'Raapstelen', 'Radijs', 'Rammenas', 'Rode biet', 'Rode kool', 'Rucola', 'Savooiekool', 'Schorseneren', 'Selderij', 'Sla', 'Snijbiet', 'Snijbonen', 'Spitskool', 'Tomaat', 'Ui', 'Veldsla', 'Venkel', 'Witte kool'],
    november: ['Andijvie', 'Bloemkool', 'Boerenkool', 'Broccoli', 'Courgette', 'Knolselderij', 'Koolraap', 'Paksoi', 'Pastinaak', 'Paprika', 'Pompoen', 'Prei', 'Rammenas', 'Rode kool', 'Savooiekool', 'Schorseneren', 'Selderij', 'Sla', 'Spruiten', 'Ui', 'Veldsla', 'Witte kool', 'Winterwortel'],
    december: ['Boerenkool', 'Knolselderij', 'Koolraap', 'Paksoi', 'Pastinaak', 'Paprika', 'Pompoen', 'Prei', 'Rammenas', 'Rode kool', 'Savooiekool', 'Schorseneren', 'Selderij', 'Spruiten', 'Ui', 'Veldsla', 'Witte kool', 'Winterwortel']
  },
  winter: {
    januari: ['Aardperen', 'Boerenkool', 'Knolselderij', 'Koolraap', 'Paksoi', 'Pastinaak', 'Pompoen', 'Prei', 'Rammenas', 'Rode kool', 'Savooiekool', 'Schorseneren', 'Spruiten', 'Ui', 'Veldsla', 'Witlof', 'Witte kool', 'Winterwortel'],
    februari: ['Aardperen', 'Boerenkool', 'Knolselderij', 'Paksoi', 'Pastinaak', 'Pompoen', 'Prei', 'Rammenas', 'Rode kool', 'Savooiekool', 'Schorseneren', 'Spruiten', 'Ui', 'Veldsla', 'Witlof', 'Witte kool', 'Winterwortel'],
    maart: ['Aardperen', 'Bloemkool', 'Boerenkool', 'Broccoli', 'Knoflook (vers)', 'Knolselderij', 'Paksoi', 'Pastinaak', 'Pompoen', 'Postelein', 'Prei', 'Rammenas', 'Rode kool', 'Savooiekool', 'Schorseneren', 'Selderij', 'Spinazie', 'Spruiten', 'Ui', 'Veldsla', 'Witlof', 'Witte kool', 'Winterwortel']
  }
};

function SeasonTable({ season, months }: { season: string; months: Record<string, string[]> }) {
  const monthNames = Object.keys(months);
  const maxItems = Math.max(...monthNames.map(m => months[m].length));

  return (
    <div className="mb-12">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 capitalize">{season}</h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-emerald-600 text-white">
              {monthNames.map(month => (
                <th key={month} className="border border-gray-300 px-4 py-3 text-left capitalize font-semibold">
                  {month}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: maxItems }).map((_, rowIndex) => (
              <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                {monthNames.map(month => (
                  <td key={`${month}-${rowIndex}`} className="border border-gray-300 px-4 py-2 text-gray-700">
                    {months[month][rowIndex] || ''}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function EatingSeasonalsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-linear-to-br from-emerald-50 to-green-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Link href="/recepten" className="text-emerald-600 hover:text-emerald-700 font-semibold mb-4 inline-block">
              ← Terug naar recepten
            </Link>
            <h1 className="text-5xl font-bold text-gray-900 mt-4">Eten met de seizoenen</h1>
            <p className="text-xl text-gray-600 mt-4">Gezonder voor mens en milieu</p>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12 p-8 bg-emerald-50 rounded-lg">
              <p className="text-lg text-gray-700 mb-4">
                Als je eet met de seizoenen dan eet je wat er op dat moment dichtbij voor jou beschikbaar is en hoeft het geen kilometers af te leggen voordat het op jouw bord ligt. Gezonder voor mens en milieu.
              </p>
              <p className="text-gray-700">
                Onderstaand overzicht geeft aan wat er aan groenten beschikbaar is in de verschillende seizoenen.
              </p>
            </div>

            <SeasonTable season="Lente" months={seasonalProduce.lente} />
            <SeasonTable season="Zomer" months={seasonalProduce.zomer} />
            <SeasonTable season="Herfst" months={seasonalProduce.herfst} />
            <SeasonTable season="Winter" months={seasonalProduce.winter} />

            <div className="mt-12 p-8 bg-linear-to-br from-emerald-50 to-green-50 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Voordelen van seizoensgroenten</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Voor uw gezondheid:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>✓ Meer voedingsstoffen</li>
                    <li>✓ Beter voor uw spijsvertering</li>
                    <li>✓ Meer vitaminen en mineralen</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Voor het milieu:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>✓ Minder CO2-uitstoot</li>
                    <li>✓ Lokale economie steunt</li>
                    <li>✓ Minder verpakking nodig</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link href="/recepten" className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition">
                Terug naar recepten
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
