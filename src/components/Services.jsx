const services = [
  {
    icon: '🏗️',
    title: 'Construcción desde cero',
    desc: 'Edificamos tu proyecto completo: desde los planos hasta la entrega de llaves, con materiales de primera y mano de obra calificada.',
    items: ['Casas familiares', 'Locales comerciales', 'Bodegas industriales'],
  },
  {
    icon: '🔨',
    title: 'Remodelación y ampliación',
    desc: 'Transformamos y mejoramos espacios existentes, ya sea una habitación, cocina, baño o toda la propiedad.',
    items: ['Cocinas y baños', 'Fachadas', 'Ampliaciones de planta'],
  },
  {
    icon: '📐',
    title: 'Diseño y planos',
    desc: 'Nuestros arquitectos e ingenieros diseñan planos funcionales, estéticos y ajustados a tu presupuesto.',
    items: ['Planos arquitectónicos', 'Planos estructurales', 'Renders 3D'],
  },
  {
    icon: '🏘️',
    title: 'Proyectos residenciales',
    desc: 'Desarrollamos conjuntos habitacionales con visión urbanística, espacios verdes y comunidades pensadas para vivir bien.',
    items: ['Urbanizaciones', 'Conjuntos cerrados', 'Casas en serie'],
  },
  {
    icon: '🔧',
    title: 'Acabados y pintura',
    desc: 'Terminamos cada obra con los mejores acabados: pisos, enchapes, pintura, cielos rasos y mucho más.',
    items: ['Pisos y enchapes', 'Pintura interior/exterior', 'Cielos rasos'],
  },
  {
    icon: '📋',
    title: 'Asesoría y permisos',
    desc: 'Te acompañamos en el proceso legal: permisos de construcción, licencias y trámites ante las autoridades competentes.',
    items: ['Licencias de construcción', 'Permisos municipales', 'Consultoría técnica'],
  },
]

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-brand-orange text-xs font-bold tracking-[0.3em] uppercase mb-4">
            Nuestros servicios
          </p>
          <h2 className="text-4xl md:text-5xl text-brand-blue font-black mb-5">
            Todo lo que necesitas
            <br />en un solo lugar
          </h2>
          <p className="text-brand-gray text-lg max-w-xl mx-auto">
            Desde el diseño hasta la entrega, somos tu aliado en cada etapa de la construcción.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group border-2 border-brand-blue-pale rounded-lg p-7 hover:border-brand-orange hover:shadow-lg transition-all duration-200"
            >
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="font-black text-brand-blue text-lg mb-3">{s.title}</h3>
              <p className="text-brand-gray text-sm leading-relaxed mb-5">{s.desc}</p>
              <ul className="space-y-1.5">
                {s.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-brand-gray text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
