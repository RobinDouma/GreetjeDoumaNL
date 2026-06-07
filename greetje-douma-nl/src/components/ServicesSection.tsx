export default function ServicesSection() {
  const services = [
    'Persoonlijke aandacht',
    'Gedreven met gedegen kennis',
    'Op maat gemaakt behandelplan met voedingsadvies',
    'Op maat gemaakt suppletie advies',
    'Holistische kijk op gezondheid',
  ];

  return (
    <section id="diensten" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">
          Voel je fitter door de juiste begeleiding in voeding
        </h2>
        <p className="text-xl text-gray-600 mb-12">
          Wat veel mensen zich niet realiseren is dat voeding van invloed is op de gezondheid. 
          Als je andere keuzes maakt kan dat al vrij snel ervoor zorgen dat jij je fitter gaat voelen. 
          Een oplossing is misschien gemakkelijker dan je denkt.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="text-3xl text-emerald-600 mb-4">★</div>
              <p className="text-gray-900 font-semibold">{service}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a 
            href="#contact"
            className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition"
          >
            Aanbod
          </a>
        </div>

        <div className="mt-20 bg-white p-12 rounded-lg shadow">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Het gehele traject sta ik voor jouw klaar
          </h3>
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
            Tijdens de consulten is er altijd aandacht voor de voeding, voor de kwaliteit van slaap 
            en bewegen. De complete leefstijl nemen we mee. Ook tussen de consulten hebben we op 
            regelmatige basis contact via app of mail. Je doet het wel zelf, maar je hoeft het niet 
            alleen te doen.
          </p>
        </div>
      </div>
    </section>
  );
}
