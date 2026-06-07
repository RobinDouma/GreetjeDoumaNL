import { Metadata } from 'next';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Recepten - Greetje Douma',
  description: 'Gezonde recepten met ingrediënten uit het seizoen. Recepten voor oervoeding en gezond eten.',
  keywords: 'recepten, gezonde recepten, oervoeding recepten, biologisch eten',
  openGraph: {
    title: 'Recepten - Greetje Douma',
    description: 'Ontdek gezonde recepten van Greetje Douma',
    type: 'website',
  },
};

const recipes = [
  {
    slug: 'blauwe-bessen-mango-muffins',
    title: 'Blauwe bessen – Mango muffins',
    description: 'Heerlijke muffins met verse blauwe bessen en mango'
  },
  {
    slug: 'geroosterde-groenten',
    title: 'Geroosterde groenten',
    description: 'Seizoengroenten geroosterd met kruiden'
  },
  {
    slug: 'bloemkool-soep',
    title: 'Bloemkool soep',
    description: 'Romige bloemkool soep zonder melk'
  },
  {
    slug: 'bananen-pannenkoek',
    title: 'Bananen pannenkoek',
    description: 'Gezonde pannenkoeken met banaan'
  },
  {
    slug: 'salade',
    title: 'Salade',
    description: 'Verse seizoen salade met dressing'
  },
  {
    slug: 'aspergequiche-met-parmaham',
    title: 'Aspergequiche met parmaham',
    description: 'Lentedelicatesse: aspergequiche met parmaham'
  },
  {
    slug: 'crackers',
    title: 'Crackers',
    description: 'Gezonde zelfgemaakte crackers'
  },
  {
    slug: 'bananencake',
    title: 'Bananencake',
    description: 'Sappige bananencake zonder suiker'
  },
  {
    slug: 'bananen-avocado-mousse',
    title: 'Bananen avocado mousse',
    description: 'Romige mousse met banaan en avocado'
  }
];

export default function RecipesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-linear-to-br from-emerald-50 to-green-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900">Recepten</h1>
            <p className="text-xl text-gray-600 mt-4">Gezonde recepten met seizoenlijke ingrediënten</p>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <Link 
                href="/eten-met-de-seizoenen"
                className="inline-flex items-center bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition"
              >
                <span className="mr-2">📅</span>
                Eten met de seizoenen
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {recipes.map((recipe) => (
                <Link 
                  key={recipe.slug}
                  href={`/recepten/${recipe.slug}`}
                  className="group"
                >
                  <div className="bg-linear-to-br from-gray-50 to-gray-100 aspect-square rounded-lg overflow-hidden mb-4 group-hover:shadow-lg transition">
                    <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-emerald-200 to-green-200">
                      <span className="text-6xl">🍳</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-emerald-600 transition">
                    {recipe.title}
                  </h3>
                  <p className="text-gray-600 mt-2">
                    {recipe.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
