import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Logo and Tagline */}
          <div>
            <Link href="/" className="text-2xl font-bold text-emerald-400 hover:text-emerald-300 inline-block mb-2">
              Greetje Douma
            </Link>
            <p className="text-gray-400 text-sm">
              Orthomoleculair Therapeut Friesland
            </p>
          </div>

          {/* Column 2: Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-gray-400 text-sm">
              <div>
                <p className="font-medium text-white mb-1">Adres:</p>
                <p>De Boek 15, 9251 NK, Burgum</p>
              </div>
              <div>
                <p className="font-medium text-white mb-1">E-mail:</p>
                <a href="mailto:info@greetjedouma.nl" className="hover:text-emerald-400 transition">
                  info@greetjedouma.nl
                </a>
              </div>
              <div>
                <p className="font-medium text-white mb-1">Telefoon:</p>
                <a href="tel:+31651867063" className="hover:text-emerald-400 transition">
                  06 51 86 70 63
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Links */}
          <div>
            <h4 className="font-semibold mb-4">Navigatie</h4>
            <div className="space-y-2 text-gray-400 text-sm">
              <Link href="/" className="hover:text-emerald-400 transition block">Home</Link>
              <a href="/#over" className="hover:text-emerald-400 transition block">Over mij</a>
              <Link href="/tarieven/werkwijze" className="hover:text-emerald-400 transition block">Aanbod</Link>
              <Link href="/kennismaken" className="hover:text-emerald-400 transition block">Kennismaken</Link>
              <a href="/#faq" className="hover:text-emerald-400 transition block">FAQ</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Greetje Douma. Alle rechten voorbehouden.
            </p>
            <div className="flex gap-6 text-gray-400 text-sm">
              <Link href="/privacy-policy" className="hover:text-emerald-400 transition">Privacy Policy</Link>
              <Link href="/algemene-voorwaarden" className="hover:text-emerald-400 transition">Algemene voorwaarden</Link>
            </div>
          </div>
          <p className="text-gray-500 text-xs">
            KvK: 73507180 | Deze website is gemaakt met Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
