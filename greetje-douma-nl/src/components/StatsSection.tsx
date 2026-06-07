export default function StatsSection() {
  const stats = [
    { number: '4+', label: 'jaar', description: 'Ervaring als orthomoleculair voedingsdeskundige' },
    { number: '10+', label: 'jaar', description: 'Ervaring met gezonde (oer)voeding' },
    { number: '50+', label: 'jaar', description: 'Levenservaring' },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl font-bold text-emerald-600 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-500 mb-3">{stat.label}</div>
              <p className="text-gray-600">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
