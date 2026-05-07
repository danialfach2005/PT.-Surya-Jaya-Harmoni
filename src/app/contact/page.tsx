import type { Metadata } from 'next'
import ContactForm from '@/modules/contact/ContactForm'
import SectionReveal from '@/shared/components/SectionReveal'
import { siteConfig } from '@/core/config/site'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Hubungi Kami',
  description:
    'Hubungi PT. Surya Jaya Harmoni untuk konsultasi dan inquiry sparepart alat berat. Respons cepat via WhatsApp, telepon, email, atau kunjungan langsung.',
}

const contactInfo = [
  { icon: Phone, label: 'Telepon', value: '+62 812-3456-7890', href: `tel:+${siteConfig.phone}` },
  { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  {
    icon: MapPin,
    label: 'Alamat',
    value: 'Jl. Industri Raya No. 88, Jakarta Timur',
    href: '#map',
  },
  {
    icon: Clock,
    label: 'Jam Kerja',
    value: 'Senin - Sabtu, 08:00 - 17:00',
    href: undefined,
  },
]

export default function ContactPage() {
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
        <div className="container-main relative z-10">
          <SectionReveal>
            <span className="badge bg-white/10 text-accent border-0 mb-4 inline-flex">
              Kontak
            </span>
            <h1 className="heading-1 text-white mb-4">
              Hubungi <span className="text-accent">Kami</span>
            </h1>
            <p className="text-lg text-white/60 max-w-xl">
              Konsultasikan kebutuhan sparepart alat berat Anda. Tim kami siap
              merespons dalam waktu kurang dari 1 jam kerja.
            </p>
          </SectionReveal>
        </div>
      </section>

      <div className="container-main section-padding">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <SectionReveal>
              <h2 className="heading-3 text-neutral-900 mb-6">Informasi Kontak</h2>
              <div className="space-y-5 mb-10">
                {contactInfo.map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-semibold text-neutral-900 hover:text-primary transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-neutral-900">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Halo, saya ingin konsultasi kebutuhan sparepart alat berat.')}`}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp-btn"
                className="btn-whatsapp w-full text-base py-4"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat via WhatsApp</span>
              </a>
            </SectionReveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <SectionReveal delay={200}>
              <div className="card p-6 sm:p-8">
                <h2 className="heading-3 text-neutral-900 mb-2">Kirim Inquiry</h2>
                <p className="text-body-sm mb-8">
                  Isi formulir di bawah dan tim kami akan merespons dalam 1 jam
                  kerja.
                </p>
                <ContactForm />
              </div>
            </SectionReveal>
          </div>
        </div>

        {/* Map */}
        <SectionReveal delay={300}>
          <div id="map" className="mt-16">
            <h2 className="heading-3 text-neutral-900 mb-6">Lokasi Kami</h2>
            <div className="rounded-2xl overflow-hidden border border-neutral-100 shadow-card">
              <iframe
                src={siteConfig.mapEmbedUrl}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi PT. Surya Jaya Harmoni"
              />
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
