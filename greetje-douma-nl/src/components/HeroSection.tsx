export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-emerald-50 to-green-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Gezond, stralend en energiek ouder worden
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Ontdek hoe je leven kan worden verbeterd door de juiste voeding. Ik help jou hier graag bij.
        </p>
        <a 
          href="#diensten"
          className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition"
        >
          Aanbod bekijken
        </a>
      </div>
    </section>
  );
}
