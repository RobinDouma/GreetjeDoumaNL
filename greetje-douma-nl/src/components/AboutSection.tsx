export default function AboutSection() {
  return (
    <section id="over" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Over Greetje Douma</h2>
            <p className="text-gray-600 text-lg mb-4">
              Ik ben Greetje Douma, woon in Burgum en heb al jarenlang een passie voor voeding. 
              Gezonde voeding, biologisch, zo vers mogelijk en zonder toevoegingen. 
              Wat dit voor een mens kan betekenen boeit mij enorm.
            </p>
            <p className="text-gray-600 text-lg mb-4">
              Krijgt het lichaam voldoende voedingsstoffen (eiwitten, vetten en koolhydraten), 
              maar natuurlijk ook vitaminen en mineralen. Dit is noodzakelijk voor alle processen 
              die zich in het lichaam afspelen. Dat zit allemaal behoorlijk ingenieus in elkaar 
              en die werken alleen goed met voldoende voedingsstoffen.
            </p>
            <p className="text-gray-600 text-lg">
              Maar ook zaken als stress, slaap en bewegen spelen een rol in het ontstaan van klachten. 
              Dus ik kijk naar het complete leefstijl verhaal.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Greetje Douma</h3>
            <p className="text-emerald-600 font-semibold mb-4">Orthomoleculair Therapeut Friesland</p>
            <div className="space-y-4 text-gray-600">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Specialisaties:</h4>
                <ul className="list-disc list-inside space-y-2">
                  <li>Voedingsadvisering op basis van oervoeding</li>
                  <li>Holistische benadering van gezondheid</li>
                  <li>Orthomoleculaire geneeskunde</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Ligging:</h4>
                <p>De Boek 15, 9251 NK, Burgum</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
