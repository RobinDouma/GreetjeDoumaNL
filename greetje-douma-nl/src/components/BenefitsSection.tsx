export default function BenefitsSection() {
  const benefits = [
    { icon: '🦴', title: 'Betere spijsvertering' },
    { icon: '⚖️', title: 'Hormonen in balans' },
    { icon: '✨', title: 'Verbeterde huid' },
    { icon: '⚡', title: 'Meer energie' },
  ];

  return (
    <section id="voordelen" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-gray-900 mb-4">
          Ontdek de voordelen van oervoeding
        </h2>
        <p className="text-center text-gray-600 text-lg mb-16 max-w-2xl mx-auto">
          Ervaar de transformatie van juiste voeding
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="text-6xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900">{benefit.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
