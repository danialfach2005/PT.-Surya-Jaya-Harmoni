import type { Metadata } from 'next'
import SectionReveal from '@/shared/components/SectionReveal'
import { siteConfig } from '@/core/config/site'
import {
  Wrench,
  HeadphonesIcon,
  Link2,
  CheckCircle,
  MessageCircle,
  Shield,
  Clock,
  Zap,
  ArrowRight,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Layanan',
  description:
    'Layanan penyediaan sparepart alat berat by request, konsultasi teknis, dan supply chain support dari PT. Surya Jaya Harmoni.',
}

const services = [
  {
    icon: Wrench,
    title: 'Penyediaan Sparepart By Request',
    description:
      'Kami menyediakan sparepart alat berat sesuai kebutuhan spesifik Anda. Cukup kirimkan part number, foto komponen, atau deskripsi kebutuhan — tim kami akan mencarikan sparepart yang tepat dengan harga terbaik.',
    details: [
      'Excavator: Komatsu, Caterpillar, Hitachi, Kobelco, Volvo, Doosan',
      'Bulldozer: Komatsu, Caterpillar',
      'Wheel Loader: Komatsu, Caterpillar, SDLG',
      'Dump Truck: Komatsu, Caterpillar, Hino',
      'Komponen Hydraulic: Cylinder, Pump, Motor, Valve, Seal Kit',
      'Komponen Engine: Turbocharger, Injector, Liner Kit, Gasket',
      'Undercarriage: Track Chain, Roller, Sprocket, Idler',
      'Attachment: Bucket Teeth, Cutting Edge, Pin & Bushing',
      'Filter: Oil, Fuel, Air, Hydraulic',
    ],
    color: 'from-primary to-accent',
  },
  {
    icon: HeadphonesIcon,
    title: 'Konsultasi Teknis',
    description:
      'Tim teknis kami yang berpengalaman lebih dari 15 tahun siap membantu Anda mengidentifikasi kebutuhan sparepart yang tepat. Layanan konsultasi ini GRATIS dan tanpa komitmen.',
    details: [
      'Identifikasi part number dari foto atau deskripsi',
      'Rekomendasi komponen OEM vs aftermarket',
      'Analisis kebutuhan preventive maintenance',
      'Estimasi budget pengadaan sparepart',
      'Konsultasi via WhatsApp, telepon, atau visit',
      'Respons dalam waktu kurang dari 1 jam kerja',
    ],
    color: 'from-blue-500 to-cyan-400',
  },
  {
    icon: Link2,
    title: 'Supply Chain Support',
    description:
      'Kami menjadi mitra supply chain yang andal untuk perusahaan konstruksi, pertambangan, perkebunan, dan rental alat berat. Sistem pengadaan profesional dengan pengiriman terjadwal ke seluruh Indonesia.',
    details: [
      'Kontrak supply jangka panjang dengan harga khusus',
      'Sistem Purchase Order & Invoice profesional',
      'Pengiriman terjadwal nasional (darat, laut, udara)',
      'Stok prioritas untuk mitra kontrak',
      'Laporan pengadaan berkala',
      'Dedicated account manager',
    ],
    color: 'from-purple-500 to-pink-400',
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen pb-16">
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 bg-gradient-to-br from-primary-900 via-primary-800 to-primary overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-0 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

        <div className="container-main relative z-10">
          <SectionReveal>
            <span className="badge bg-white/10 text-accent border-0 mb-4 inline-flex">
              Layanan
            </span>
            <h1 className="heading-1 text-white mb-4">
              Layanan <span className="text-accent">Kami</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl">
              Solusi lengkap untuk kebutuhan sparepart alat berat Anda — dari
              penyediaan komponen hingga konsultasi teknis dan dukungan supply chain.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Trust Highlights */}
      <section className="py-8 bg-white border-b border-neutral-100">
        <div className="container-main">
          <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
            {[
              { icon: Shield, label: 'Trusted Supplier', sub: '15+ Tahun' },
              { icon: Clock, label: 'Fast Response', sub: '< 1 Jam' },
              { icon: Zap, label: 'By Request', sub: 'Custom Order' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm text-neutral-900">
                    {item.label}
                  </p>
                  <p className="text-xs text-neutral-400">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section-padding bg-white">
        <div className="container-main space-y-16">
          {services.map((service, index) => (
            <SectionReveal key={index} delay={index * 150}>
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="heading-3 text-neutral-900 mb-4">{service.title}</h2>
                  <p className="text-body mb-8">{service.description}</p>

                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Halo, saya tertarik dengan layanan: ${service.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Konsultasi Sekarang</span>
                  </a>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="card p-6 sm:p-8">
                    <h4 className="font-heading font-semibold text-sm text-neutral-900 mb-4 uppercase tracking-wider">
                      Detail Layanan
                    </h4>
                    <ul className="space-y-3">
                      {service.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                          <span className="text-sm text-neutral-600">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-padding bg-neutral-50">
        <div className="container-main">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="heading-2 text-neutral-900 mb-4">
                Siap <span className="gradient-text">Memulai?</span>
              </h2>
              <p className="text-body mb-8">
                Hubungi kami sekarang untuk konsultasi gratis. Tim kami siap membantu
                Anda menemukan solusi terbaik untuk kebutuhan sparepart alat berat.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Halo, saya ingin konsultasi kebutuhan sparepart alat berat.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp text-base px-8 py-4"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Konsultasi via WhatsApp</span>
                </a>
                <a
                  href="/contact"
                  className="btn-secondary text-base px-8 py-4"
                >
                  <span>Kirim Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  )
}
