import { Metadata } from 'next';
import Link from 'next/link';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

// Recipe data with detailed information
const recipeData: Record<string, {
  title: string;
  description: string;
  servings: number;
  prepTime: string;
  ingredients: string[];
  instructions: string[];
}> = {
  'blauwe-bessen-mango-muffins': {
    title: 'Blauwe bessen – Mango muffins',
    description: 'Heerlijke zoete muffins met verse blauwe bessen en mango',
    servings: 12,
    prepTime: '30 minuten',
    ingredients: [
      '2 eieren',
      '150 g blauwe bessen (vers of bevroren)',
      '1 mango (fijngesneden)',
      '200 g zelfrijzend bakmeel of speltmeel',
      '100 ml amandemelk',
      '75 ml kokosolie (gesmolten)',
      '1 tl vanille-extract',
      'Snuf zeezout'
    ],
    instructions: [
      'Verwarm de oven voor op 180°C.',
      'Mix de eieren, kokosolie en amandemelk.',
      'Voeg bakmeel, vanille en zout toe.',
      'Vouw voorzichtig de blauwe bessen en mangostukken onder het beslag.',
      'Verdeel het beslag over muffinvormpjes.',
      'Bak 20-25 minuten tot goudbruin.'
    ]
  },
  'geroosterde-groenten': {
    title: 'Geroosterde groenten',
    description: 'Seizoengroenten geroosterd in de oven met kruiden',
    servings: 4,
    prepTime: '40 minuten',
    ingredients: [
      '500 g seizoengroenten (zoals broccoli, paprika, courgette)',
      '3 eetlepels olijfolie',
      '2 teentjes knoflook (geperst)',
      'Zout en peper naar smaak',
      'Verse kruiden (oregano, thijm)'
    ],
    instructions: [
      'Verwarm oven voor op 200°C.',
      'Snijd groenten in gelijke stukken.',
      'Meng met olijfolie, knoflook, zout en peper.',
      'Verdeel op bakplaat.',
      'Rooster 25-30 minuten tot goudbruin.',
      'Werk af met verse kruiden.'
    ]
  },
  'bloemkool-soep': {
    title: 'Bloemkool soep',
    description: 'Romige bloemkool soep zonder room',
    servings: 4,
    prepTime: '30 minuten',
    ingredients: [
      '1 bloemkool (in roosjes)',
      '1 ui (gesnipperd)',
      '2 aardappels (gesneden)',
      '750 ml groentebouillon',
      '200 ml amandemelk',
      '1 eetlepel olijfolie',
      'Zout, peper en nootmuskaat'
    ],
    instructions: [
      'Verhit olijfolie en fruit de ui glazig.',
      'Voeg bloemkool en aardappel toe.',
      'Giet bouillon erbij en laat 20 minuten zachtjes koken.',
      'Pureer tot glad.',
      'Voeg amandemelk toe.',
      'Kruid met zout, peper en nootmuskaat.'
    ]
  },
  'bananen-pannenkoek': {
    title: 'Bananen pannenkoek',
    description: 'Gezonde pannenkoeken met banaan als bindmiddel',
    servings: 2,
    prepTime: '15 minuten',
    ingredients: [
      '2 bananen (overrijp)',
      '2 eieren',
      '100 g speltmeel',
      '1 tl bakpoeder',
      '1 tl vanille-extract',
      'Snuf zeezout',
      'Kokosolie voor bakken'
    ],
    instructions: [
      'Prak bananen goed.',
      'Mix met eieren en vanille.',
      'Voeg meel, bakpoeder en zout toe.',
      'Verhit kokosolie in koekenpan.',
      'Bak lepels beslag 3-4 minuten per kant.',
      'Serveer met vers fruit.'
    ]
  },
  'salade': {
    title: 'Salade',
    description: 'Verse seizoen salade met eigen dressing',
    servings: 4,
    prepTime: '15 minuten',
    ingredients: [
      '200 g gemengde slasoorten',
      '2 wortels (geraspt)',
      '1 komkommer (gesneden)',
      '200 g rauwe groenten naar keuze',
      '3 eetlepels olijfolie',
      '1 eetlepel appelazijn',
      'Zout, peper en dijon mosterd'
    ],
    instructions: [
      'Was alle slasoorten en groenten.',
      'Schep sla in een kom.',
      'Maak dressing: meng olijfolie, azijn en mosterd.',
      'Kruid dressing naar smaak.',
      'Voeg groenten toe.',
      'Meng voorzichtig en serveer direct.'
    ]
  },
  'aspergequiche-met-parmaham': {
    title: 'Aspergequiche met parmaham',
    description: 'Lentedelicatesse: aspergequiche met parmaham',
    servings: 6,
    prepTime: '50 minuten',
    ingredients: [
      '500 g verse witte asperges',
      '100 g parmaham',
      '4 eieren',
      '200 ml melk of amandemelk',
      '100 g gegraspte kaas',
      'Zout en peper',
      'Olijfolie'
    ],
    instructions: [
      'Verwarm oven voor op 190°C.',
      'Schil en snijd asperges in stukken.',
      'Bestrooi quiches vorm met parmaham.',
      'Voeg asperges toe.',
      'Mix eieren, melk, kaas, zout en peper.',
      'Giet over asperges.',
      'Bak 30-35 minuten tot goudbruin.'
    ]
  },
  'crackers': {
    title: 'Crackers',
    description: 'Gezonde zelfgemaakte crackers',
    servings: 24,
    prepTime: '35 minuten',
    ingredients: [
      '150 g speltmeel',
      '100 ml water',
      '2 eetlepels olijfolie',
      '1 tl zout',
      'Zaad mengsels (sesam, lijnzaad, zonnebloem)'
    ],
    instructions: [
      'Meng meel, water, olie en zout.',
      'Kneed tot glad deeg.',
      'Rol uit tussen bakpapier.',
      'Strooi zaden erover.',
      'Snijd in vierkanten.',
      'Bak 15 minuten op 180°C tot krokant.'
    ]
  },
  'bananencake': {
    title: 'Bananencake',
    description: 'Sappige bananencake zonder suiker',
    servings: 10,
    prepTime: '50 minuten',
    ingredients: [
      '3 overrijpe bananen (geperst)',
      '3 eieren',
      '200 g speltmeel',
      '100 g noten (fijngehakt)',
      '75 ml kokosolie',
      '2 tl bakpoeder',
      '1 tl vanille'
    ],
    instructions: [
      'Verwarm oven voor op 180°C.',
      'Mix bananen en eieren.',
      'Voeg kokosolie en vanille toe.',
      'Combineer meel, bakpoeder en noten.',
      'Voeg droog aan nat mengsel.',
      'Giet in ingevette vorm.',
      'Bak 35-40 minuten.'
    ]
  },
  'bananen-avocado-mousse': {
    title: 'Bananen avocado mousse',
    description: 'Romige mousse met banaan en avocado',
    servings: 2,
    prepTime: '10 minuten',
    ingredients: [
      '1 rijpe banaan',
      '1 avocado',
      '100 ml amandemelk',
      '1 eetlepel honing of agave',
      '1 tl vanille-extract',
      'Snuf zout'
    ],
    instructions: [
      'Schil en rauw banaan en avocado.',
      'Voeg amandemelk toe.',
      'Blend tot gladde mousse.',
      'Voeg honing, vanille en zout toe.',
      'Blend totdat alles goed gemengd is.',
      'Serveer direct in glazen.'
    ]
  }
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = recipeData[slug];

  if (!recipe) {
    return {
      title: 'Recept niet gevonden - Greetje Douma',
    };
  }

  return {
    title: `${recipe.title} - Greetje Douma`,
    description: recipe.description,
    keywords: `recept, ${recipe.title.toLowerCase()}, gezonde recepten`,
  };
}

export default async function RecipeDetailPage({ params }: Props) {
  const { slug } = await params;
  const recipe = recipeData[slug];

  if (!recipe) {
    return (
      <>
        <Header />
        <main className="flex-1">
          <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Recept niet gevonden</h1>
              <p className="text-gray-600 mb-6">Het recept dat u zoekt bestaat helaas niet.</p>
              <Link href="/recepten" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                Terug naar recepten
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-linear-to-br from-emerald-50 to-green-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link href="/recepten" className="text-emerald-600 hover:text-emerald-700 font-semibold mb-4 inline-block">
              ← Terug naar recepten
            </Link>
            <h1 className="text-5xl font-bold text-gray-900 mt-4">{recipe.title}</h1>
            <p className="text-xl text-gray-600 mt-4">{recipe.description}</p>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-sm text-gray-600 font-semibold uppercase">Aantal porties</p>
                <p className="text-3xl font-bold text-emerald-600">{recipe.servings}</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-sm text-gray-600 font-semibold uppercase">Bereidingstijd</p>
                <p className="text-2xl font-bold text-emerald-600">{recipe.prepTime}</p>
              </div>
              <div className="bg-emerald-50 p-6 rounded-lg">
                <p className="text-sm text-gray-600 font-semibold uppercase">Categorie</p>
                <p className="text-xl font-bold text-emerald-600">Gezonde keuken</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Ingrediënten</h2>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-emerald-600 mr-3 font-bold">✓</span>
                      <span className="text-gray-700">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Bereidingswijze</h2>
                <ol className="space-y-4">
                  {recipe.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start">
                      <span className="bg-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center shrink-0 mr-4 font-semibold">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 pt-1">{instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-12 p-8 bg-linear-to-br from-emerald-50 to-green-50 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Tips van Greetje</h3>
              <p className="text-gray-700">
                Gebruik zoveel mogelijk biologische en lokale ingrediënten. Dit recept kan je gemakkelijk aanpassen aan wat je seizoen te bieden heeft. Veel eetplezier!
              </p>
            </div>

            <div className="mt-8 text-center">
              <Link href="/recepten" className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition">
                Meer recepten
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
