const testimonials = [
  {
    name: 'Carlos Restrepo',
    role: 'Propietario, Casa Los Cedros',
    text: 'Construlejes superó todas mis expectativas. Entregaron puntual, con materiales de primera y siempre estuvieron atentos a cada detalle. Mi familia está feliz en su nuevo hogar.',
    stars: 5,
  },
  {
    name: 'María Gómez',
    role: 'Clienta de remodelación',
    text: 'Remodelaron mi cocina y mis dos baños en tiempo récord. El resultado es increíble. El equipo es muy profesional y mantiene el espacio limpio durante todo el proceso.',
    stars: 5,
  },
  {
    name: 'Andrés Montoya',
    role: 'Empresario, Bodega Norte',
    text: 'Construyeron mi bodega industrial con altísima calidad. El proceso fue transparente desde el presupuesto hasta la entrega final. Los recomiendo sin dudar.',
    stars: 5,
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-brand-orange" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-blue relative overflow-hidden">
      {/* Patrón de puntos */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* Barra naranja top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-brand-orange" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-brand-orange text-xs font-bold tracking-[0.3em] uppercase mb-4">
            Testimonios
          </p>
          <h2 className="text-4xl md:text-5xl text-white font-black">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/15 hover:bg-white/15 transition-colors"
            >
              <Stars count={t.stars} />
              <p className="text-white/80 leading-relaxed mt-5 mb-8 text-sm font-light">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center text-white font-black text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-bold text-sm">{t.name}</div>
                  <div className="text-white/50 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
