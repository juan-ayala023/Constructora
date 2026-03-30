const projects = [
  {
    id: 2,
    title: 'Casa Familia Rodríguez',
    category: 'Construcción nueva',
    location: 'La Unión',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80',
  },
  {
    id: 3,
    title: 'Bodega Comercial Norte',
    category: 'Construcción industrial',
    location: 'Zona industrial, La Unión',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    id: 4,
    title: 'Remodelación Cocina & Baños',
    category: 'Remodelación',
    location: 'La Unión',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
  },
]

export default function Projects() {
  return (
    <section id="proyectos" className="py-24 bg-brand-blue-pale">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="text-brand-orange text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Portafolio
            </p>
            <h2 className="text-4xl md:text-5xl text-brand-blue font-black leading-tight">
              Proyectos que
              <br />hablan por nosotros
            </h2>
          </div>
          <p className="text-brand-gray max-w-sm leading-relaxed">
            Cada obra es el resultado de trabajo en equipo, planificación y la confianza
            de nuestros clientes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <div
              key={p.id}
              className={`relative overflow-hidden rounded-xl ${
                i === 0 ? 'md:row-span-2 min-h-[400px]' : 'min-h-[180px]'
              } flex flex-col justify-end p-8 group cursor-pointer`}
            >
              {/* Foto de fondo */}
              <img
                src={p.image}
                alt={p.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay degradado */}
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
              {/* Barra naranja en card destacado */}
              {i === 0 && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-brand-orange" />
              )}

              <div className="relative z-10">
                <span className="inline-block text-xs font-bold text-white/70 uppercase tracking-widest mb-2 bg-white/10 px-3 py-1 rounded-full">
                  {p.category}
                </span>
                <h3 className="text-white font-black text-xl mt-2 mb-1">{p.title}</h3>
                <div className="flex items-center gap-3 text-white/55 text-sm font-medium">
                  <span>{p.location}</span>
                  <span>·</span>
                  <span>{p.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
