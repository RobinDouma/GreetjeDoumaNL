'use client';

import { useState, useEffect } from 'react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      text: 'Mijn eerste doel was om een "dip" uit mijn dag te krijgen. Mijn bloeddruk naar beneden krijgen een tweede doel. Beide zijn gelukt. Door samen met Greetje te kijken naar mijn voedingspatroon heb ik de nodige aanpassingen kunnen maken. Bij vragen kon ik altijd een appje sturen of even bellen. Fijn om op deze manier wat steun erbij te hebben. Dankjewel Greetje!',
      author: 'Alie Kingsbergen'
    },
    {
      text: 'Greetje heeft me geweldig geholpen om mijn energiepeil weer op orde te krijgen en gewicht te verliezen. Ze is heel begripvol, neemt echt de tijd en weet je op een fijne ongedwongen manier te motiveren. Greetje is een hele warme en lieve vrouw en helpt je echt verder.',
      author: 'Gerda Van Der Veen'
    },
    {
      text: 'Greetje haar begeleiding vind ik super. Ze geeft goede tips en adviezen en kan goed luisteren. En het werkt gewoon. Ik ben van mijn allergieën af en inmiddels ook een paar kilo lichter. Helemaal blij.',
      author: 'Anna Bosma'
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          De beste dokter staat in de keuken
        </h2>
        
        <div className="relative">
          <div className="bg-white rounded-lg shadow-lg p-12 min-h-96">
            <div className="text-center">
              <p className="text-xl text-gray-600 mb-8 italic">
                "{testimonials[currentIndex].text}"
              </p>
              <p className="text-lg font-semibold text-gray-900">
                {testimonials[currentIndex].author}
              </p>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition ${
                  index === currentIndex ? 'bg-emerald-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow">
              <p className="text-gray-600 text-sm mb-4">"{testimonial.text.substring(0, 100)}..."</p>
              <p className="font-semibold text-gray-900">— {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
