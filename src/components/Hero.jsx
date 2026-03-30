import { useEffect, useRef, useState } from 'react'

function useCountUp(target, duration = 1800, active = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = 0
    const step = Math.ceil(target / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(start)
    }, 16)
    return () => clearInterval(timer)
  }, [active, target, duration])
  return count
}

const stats = [
  { target: 20,   suffix: '+', label: 'Años de experiencia' },
  { target: 5000, suffix: '+', label: 'Clientes satisfechos', format: true },
  { target: 200,  suffix: '+', label: 'Productos en catálogo' },
]

function StatItem({ target, suffix, label, format, active }) {
  const count = useCountUp(target, 1800, active)
  const display = format ? count.toLocaleString('es-CO') : count
  return (
    <div className="text-center">
      <div className="text-3xl font-black text-brand-orange">{display}{suffix}</div>
      <div className="text-white/55 text-xs mt-1 font-medium">{label}</div>
    </div>
  )
}

export default function Hero() {
  const statsRef = useRef(null)
  const [started, setStarted] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect() } }, { threshold: 0.5 })
    if (statsRef.current) obs.observe(statsRef.current)
    return () => obs.disconnect()
  }, [])
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-36 pb-24"
    >
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) scale(1); }
          50%       { transform: translateY(-18px) scale(1.03); }
        }
        @keyframes floatMed {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-10px); }
        }
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); opacity: 0.35; }
          50%       { transform: translateY(6px); opacity: 0.7; }
        }
        @keyframes pulseDot {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50%       { transform: scale(1.8); opacity: 0.3; }
        }
        .anim-fade-up-1 { animation: fadeInUp 0.7s ease-out 0.1s both; }
        .anim-fade-up-2 { animation: fadeInUp 0.7s ease-out 0.3s both; }
        .anim-fade-up-3 { animation: fadeInUp 0.7s ease-out 0.5s both; }
        .anim-fade-up-4 { animation: fadeInUp 0.7s ease-out 0.7s both; }
        .anim-fade-up-5 { animation: fadeInUp 0.7s ease-out 0.9s both; }
        .anim-fade-1    { animation: fadeIn 1s ease-out 1.1s both; }
        .anim-float-1   { animation: floatSlow 7s ease-in-out infinite; }
        .anim-float-2   { animation: floatMed 5s ease-in-out infinite 1s; }
        .anim-scroll    { animation: scrollBounce 1.8s ease-in-out infinite; }
        .anim-dot-1     { animation: pulseDot 2.5s ease-in-out infinite; }
        .anim-dot-2     { animation: pulseDot 3s ease-in-out infinite 1s; }
      `}</style>

      {/* Background */}
      <div className="absolute inset-0 bg-brand-blue" />

      {/* Patrón de puntos */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Barra naranja decorativa izquierda */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-orange" />

      {/* Círculos decorativos flotantes */}
      <div className="anim-float-1 absolute top-24 right-16 w-72 h-72 border border-white/10 rounded-full" />
      <div className="anim-float-2 absolute bottom-24 left-16 w-44 h-44 border border-white/10 rounded-full" />
      <div className="anim-float-1 absolute top-1/3 right-1/3 w-96 h-96 border border-white/5 rounded-full" style={{ animationDelay: '2s' }} />

      {/* Puntos naranjas */}
      <div className="anim-dot-1 absolute top-1/2 right-1/4 w-3 h-3 bg-brand-orange rounded-full" />
      <div className="anim-dot-2 absolute top-1/3 left-1/3 w-2 h-2 bg-brand-orange rounded-full" />
      <div className="anim-dot-1 absolute bottom-1/3 right-1/3 w-2 h-2 bg-brand-orange rounded-full" style={{ animationDelay: '1.5s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <p className="anim-fade-up-1 text-brand-orange text-xs font-bold tracking-[0.35em] uppercase mb-6">
          La Unión, Antioquia · Materiales y Soluciones para la Construcción
        </p>
        <h1 className="anim-fade-up-2 text-5xl md:text-7xl text-white font-black leading-tight mb-8">
          Solidez que{' '}
          <span className="text-brand-orange">construye</span>
          <br />futuro
        </h1>
        <p className="anim-fade-up-3 text-white/75 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          En Construlejes proveemos materiales y soluciones constructivas de alta calidad,
          con asesoría técnica especializada y más de 20 años respaldando a Colombia.
        </p>
        <div className="anim-fade-up-4 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#servicios"
            className="bg-brand-orange text-white font-bold px-8 py-4 rounded hover:opacity-90 hover:scale-105 transition-all duration-200"
          >
            Ver servicios
          </a>
          <a
            href="#contacto"
            className="border-2 border-white/50 text-white font-bold px-8 py-4 rounded hover:bg-white/10 hover:scale-105 transition-all duration-200"
          >
            Solicitar cotización
          </a>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="anim-fade-up-5 mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto border-t border-white/15 pt-10">
          {stats.map((s) => (
            <StatItem key={s.label} {...s} active={started} />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="anim-fade-1 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/35">
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <div className="anim-scroll w-px h-10 bg-linear-to-b from-white/35 to-transparent" />
      </div>
    </section>
  )
}
