'use client';

import { useState } from 'react';

export default function OervoedinSection() {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const goodFoods = [
    'Wild',
    'Gevogelte',
    'Vis en alles wat nog meer uit de zee komt',
    'Noten en zaden',
    'Eieren',
    'Paddenstoelen',
    'Knollen en wortels',
    'Vruchten',
    'Groenten',
    'Gezonde vetten',
  ];

  const badFoods = [
    { category: 'Suikers', example: 'snoep, koek, ijs en frisdranken' },
    { category: 'Zuivelproducten', example: 'melk, yoghurt, kwark en vla' },
    { category: 'Granen', example: 'brood, crackers, koek en pasta' },
    { category: 'Nachtschade', example: 'aardappel, paprika, aubergine en tomaat' },
    { category: 'Peulvruchten', example: 'bonen, soja, pinda\'s en kikkererwten' },
    { category: 'Kunstmatige toevoegingen', example: 'E-nummers en conserveermiddelen' },
  ];

  return (
    <section id="oervoeding" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">Wat is oervoeding</h2>
        
        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-gray-600 mb-6">
            Onze voorouders in de oertijd hadden een ander leven dan wat wij nu hebben. Zij voedden zich 
            met wat de natuur hen gaf en dat betekende in de zomer andere voeding dan wat er in de herfst 
            en winter voorhanden was. Bovendien moest je er wel wat voor doen om voeding te krijgen. 
            Jagen en verzamelen. Dat betekende dus altijd beweging voor de maaltijd en dat heeft zo z'n 
            voordelen voor het lichaam. Niks geen overgewicht of diabetes.
          </p>

          <p className="text-gray-600 mb-6">
            Tegenwoordig is dat wel wat anders, je rijdt naar de supermarkt en je kunt alles krijgen wat 
            je maar wilt. Groenten en fruit die vroeger alleen in de zomer beschikbaar waren halen we nu 
            uit verre landen. Is dat wel zo'n goed idee?
          </p>

          <p className="text-gray-600 mb-6">
            Onze genen, waarin al ons genetisch materiaal ligt opgeslagen, zijn erg stabiel en passen zich 
            wel aan, maar niet in het tempo waarin onze voeding is veranderd. Wij leven nog met de genetische 
            informatie van 40.000 jaar geleden. Onze genen zijn daarom nog steeds ingesteld op het eten van 
            natuurlijke voeding.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div className="bg-green-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Wij gedijen dus het beste op de natuurlijke en onbewerkte voeding
            </h3>
            <ul className="space-y-3">
              {goodFoods.map((food, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-600 font-bold mr-3">✓</span>
                  <span className="text-gray-700">{food}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-red-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Voedingsmiddelen die in de oertijd niet voorkwamen
            </h3>
            <div className="space-y-3">
              {badFoods.map((food, index) => (
                <div key={index} className="border-l-4 border-red-300 pl-4">
                  <p className="font-semibold text-gray-900">{food.category}</p>
                  <p className="text-sm text-gray-600">({food.example})</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-8 rounded-lg">
          <p className="text-lg text-gray-600 mb-4">
            <strong>En dan krijg ik toch vaak de vraag: "Maar wat eet jij dan? Eet je dan nog wel lekker?"</strong>
          </p>
          <p className="text-gray-600">
            Ik kan je vertellen dat een op oervoeding gebaseerde levenstijl naast gezond ook heel erg lekker is! 
            Ik hoop dat de recepten op deze site jullie wat inspireren. Maak bij interesse eens een afspraak om 
            te horen wat jij kunt doen om je gezondheid te verbeteren. Ik vertel je er graag meer over.
          </p>
        </div>
      </div>
    </section>
  );
}
