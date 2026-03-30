const listings = [
  {
    id: 2,
    title: 'Carmelo — Lote #151',
    price: 'Vendida',
    location: 'Villas del Carmelo, La Unión',
    floors: 2,
    tag: 'Vendida',
    tagClass: 'bg-gray-500 text-white',
    desc: 'Casa terminada y entregada en el conjunto Carmelo. Proyecto ejecutado con los más altos estándares de calidad.',
    images: ['/222.jpeg'],
    sold: true,
  },
  {
    id: 1,
    title: 'Villas del Carmelo — Lote #107',
    price: '$ 210.000.000',
    location: 'Villas del Carmelo, La Unión',
    floors: 2,
    tag: 'Disponible',
    tagClass: 'bg-brand-orange text-white',
    desc: 'Casa de 2 pisos en el exclusivo conjunto Villas del Carmelo. Excelentes acabados, zona residencial tranquila y segura.',
    images: ['/primera.jpeg', '/segunda.jpeg'],
  },
]

import { useState } from 'react'

function ImageCarousel({ images }) {
  const [idx, setIdx] = useState(0)
  if (!images || images.length === 0) return null
  return (
    <div className="relative h-48 overflow-hidden bg-gray-100">
      <img src={images[idx]} alt="" className="w-full h-full object-cover transition-opacity duration-300" />
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.preventDefault(); setIdx((idx - 1 + images.length) % images.length) }}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full w-7 h-7 flex items-center justify-center transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            onClick={(e) => { e.preventDefault(); setIdx((idx + 1) % images.length) }}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full w-7 h-7 flex items-center justify-center transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button key={i} onClick={(e) => { e.preventDefault(); setIdx(i) }}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${i === idx ? 'bg-white' : 'bg-white/40'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function BedIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12V7a1 1 0 011-1h16a1 1 0 011 1v5M3 12h18M3 12v5m18-5v5M3 17h18" />
    </svg>
  )
}
function BathIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14h16M4 14a2 2 0 01-2-2V6a2 2 0 012-2h3m13 10v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2m6 4v2m4-2v2" />
    </svg>
  )
}
function AreaIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
    </svg>
  )
}

export default function ForSale() {
  return (
    <section id="venta" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-brand-orange text-xs font-bold tracking-[0.3em] uppercase mb-4">
            Casas en venta
          </p>
          <h2 className="text-4xl md:text-5xl text-brand-blue font-black mb-5">
            Encuentra tu hogar ideal
            <br />en La Unión
          </h2>
          <p className="text-brand-gray text-lg max-w-xl mx-auto">
            Propiedades construidas por nosotros, con garantía total y listas para vivir.
            Tu próximo hogar te espera.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="group rounded-xl overflow-hidden border-2 border-brand-blue-pale hover:border-brand-orange hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative">
                {listing.images ? (
                  <>
                    <ImageCarousel images={listing.images} />
                    {listing.sold && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
                        <span className="bg-gray-700 text-white text-sm font-black px-4 py-1.5 rounded-full tracking-widest uppercase rotate-[-15deg]">Vendida</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className={`relative h-48 bg-linear-to-br ${listing.gradient} overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-16 h-16 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <div className="absolute inset-0 group-hover:bg-black/10 transition-colors" />
                  </div>
                )}
                <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full z-10 ${listing.tagClass}`}>
                  {listing.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <div className="text-xs text-brand-gray mb-1 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {listing.location}
                </div>
                <h3 className="font-black text-brand-blue text-base mb-2 leading-snug">{listing.title}</h3>
                <p className="text-brand-gray text-xs leading-relaxed mb-4 flex-1">{listing.desc}</p>

                {/* Specs */}
                <div className="flex items-center gap-4 text-brand-gray text-xs mb-4 pb-4 border-b border-brand-blue-pale">
                  {listing.floors ? (
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 14v3m4-3v3m4-3v3" /></svg>
                      {listing.floors} pisos
                    </span>
                  ) : (
                    <>
                      <span className="flex items-center gap-1"><BedIcon />{listing.beds} hab.</span>
                      <span className="flex items-center gap-1"><BathIcon />{listing.baths} baños</span>
                      <span className="flex items-center gap-1"><AreaIcon />{listing.area} m²</span>
                    </>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className={`font-black text-sm ${listing.sold ? 'text-gray-400 line-through' : 'text-brand-blue'}`}>{listing.price}</span>
                  <a
                    href="#contacto"
                    className="text-xs font-bold text-brand-orange hover:opacity-80 flex items-center gap-1 transition-opacity"
                  >
                    Más info
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 border-2 border-brand-blue text-brand-blue font-bold px-8 py-3.5 rounded hover:bg-brand-blue hover:text-white transition-all"
          >
            Ver todas las propiedades
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
