import Reveal from '@/shared/components/Reveal'

const brands = [
  { name: 'Komatsu', initial: 'K' },
  { name: 'Caterpillar', initial: 'CAT' },
  { name: 'Hitachi', initial: 'H' },
  { name: 'Kobelco', initial: 'KB' },
  { name: 'Volvo', initial: 'V' },
  { name: 'Doosan', initial: 'D' },
]

export default function BrandsSection() {
  return (
    <section id="brands-section" className="py-12 bg-neutral-50 border-y border-neutral-100">
      <div className="container-main">
        <Reveal>
          <div className="flex flex-col items-center">
            <p className="text-sm font-medium text-neutral-400 uppercase tracking-widest mb-8">
              Kompatibel dengan brand terkemuka
            </p>
            <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
              {brands.map((brand) => (
                <div
                  key={brand.name}
                  className="flex items-center gap-2 text-neutral-300 hover:text-primary transition-colors duration-300 cursor-default group"
                >
                  <div className="w-10 h-10 rounded-lg bg-neutral-100 group-hover:bg-primary-50 flex items-center justify-center transition-colors duration-300">
                    <span className="font-heading font-bold text-sm text-neutral-400 group-hover:text-primary transition-colors duration-300">
                      {brand.initial}
                    </span>
                  </div>
                  <span className="font-heading font-semibold text-sm text-neutral-400 group-hover:text-primary transition-colors duration-300">
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
