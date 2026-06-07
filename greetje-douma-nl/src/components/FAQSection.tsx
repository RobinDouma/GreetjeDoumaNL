'use client';

import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'Zijn er naast de pakketten ook losse afspraken mogelijk?',
      answer: 'Ja zeker, de pakketten zijn handig om een heel traject af te spreken, maar daarnaast is alles ook los mogelijk. Dus zowel de afspraken als de onderzoeken. Het is namelijk best wel voor te stellen dat een probleem niet binnen drie maanden opgelost is. Of dat je liever zelf per keer afspreekt.'
    },
    {
      question: 'Voor welke klachten kan ik bij jou terecht?',
      answer: 'Je kunt voor de meest uiteenlopende klachten bij mij terecht. Dat kan gaan van overgewicht tot huidklachten zoals acné, rosacea of psoriasis of andere chronische aandoeningen of vermoeidheidsklachten.'
    },
    {
      question: 'Kan ik dan daarna nooit meer iets anders eten dan oervoeding?',
      answer: 'Nee hoor, je moet dit niet zien als het zoveelste dieet. Ik zie dit als leefstijl en daar past zo af en toe best eens iets ander bij. Soms ook zelfs wel een patatje als je dat lekker vindt. Soms moet je in het begin even strak er in gaan om een leefstijl aan te passen, maar op termijn is een 80/20 regel altijd heel mooi.'
    },
    {
      question: 'Moet ik mijn voedingspatroon in één keer helemaal omgooien?',
      answer: 'Soms kan het goed zijn om in één keer het roer om te gooien. Vaak is het beter om het geleidelijk te doen zodat zowel jij als jouw lichaam kan wennen aan andere voeding.'
    },
    {
      question: 'Ik woon niet alleen, mijn gezin is er ook. Betekent dit dat ik nu op twee verschillende manieren moet koken?',
      answer: 'Je werkt aan een verandering van leefstijl die niet alleen voor jou gezond is, maar ook voor jouw gezin. Dus nee, je kunt gewoon wat jij eet ook aan jouw gezin geven en reken er maar op dat ze lekker eten.'
    },
    {
      question: 'Ik blijf het toch vreemd vinden dat je geen brood eet. Dat eten we toch al heel lang.',
      answer: 'Je hebt helemaal gelijk dat er goeie stoffen in granen zitten, maar er zitten ook minder goeie stoffen in. Dat noemen we antinutriënten. We kennen natuurlijk allemaal wel de gluten in brood waar veel mensen last van hebben. Naast gluten zijn nog veel meer antinutriënten die een negatief effect hebben op o.a. de darmgezondheid zoals fytinezuur, lectinen etc.'
    },
  ];

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
          Veelgestelde vragen
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition"
              >
                <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                <span className={`transform transition ${openIndex === index ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">Heb je nog meer vragen?</p>
          <a 
            href="mailto:info@greetjedouma.nl"
            className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition"
          >
            Aanbod bekijken
          </a>
        </div>
      </div>
    </section>
  );
}
