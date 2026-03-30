const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Garantía total',
    desc: 'Respaldamos cada obra con garantía escrita y acompañamiento post-entrega.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Entregas a tiempo',
    desc: 'Cumplimos los plazos acordados. Tu tiempo es tan valioso como el nuestro.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Equipo experto',
    desc: 'Ingenieros, arquitectos y maestros de obra certificados con amplia experiencia.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: 'Materiales premium',
    desc: 'Usamos solo materiales de primera calidad, seleccionados con criterio profesional.',
  },
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-brand-blue-pale">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="text-brand-orange text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Quiénes somos
            </p>
            <h2 className="text-4xl md:text-5xl text-brand-blue font-black leading-tight mb-6">
              Construyendo La Unión
              <br />
              <span className="text-brand-gray">desde hace más de 20 años</span>
            </h2>
            <p className="text-brand-gray text-lg leading-relaxed mb-6">
              Somos una empresa constructora nacida en La Unión, comprometida con el
              desarrollo habitacional y comercial de nuestra región. Cada proyecto
              es una promesa que cumplimos con trabajo, honestidad y pasión.
            </p>
            <p className="text-brand-gray leading-relaxed mb-10">
              Desde pequeñas remodelaciones hasta conjuntos residenciales, nuestro
              equipo tiene la experiencia y la dedicación para llevar tu visión a la
              realidad con los más altos estándares de calidad.
            </p>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 bg-brand-blue text-white font-bold px-7 py-3.5 rounded hover:opacity-90 transition-opacity"
            >
              Habla con nosotros
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Right – values grid */}
          <div className="grid grid-cols-2 gap-5">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white border-l-4 border-brand-orange rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="text-brand-orange mb-4">{v.icon}</div>
                <h3 className="font-bold text-brand-blue mb-2">{v.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
