'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import Reveal from '@/shared/components/Reveal'
import { siteConfig } from '@/core/config/site'
import { MessageCircle, ArrowRight, Zap, Clock } from 'lucide-react'

export default function CTASection() {
  return (
    <section id="cta-section" className="section-padding bg-white">
      <div className="container-main">
        <Reveal>
          <div className="relative rounded-3xl bg-gradient-to-br from-primary-900 via-primary-800 to-primary overflow-hidden p-10 sm:p-16 lg:p-20">
            {/* Decorative */}
            <motion.div
              className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
              animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 7, repeat: Infinity }}
            />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                backgroundSize: '30px 30px',
              }}
            />

            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {[
                  { icon: Zap, label: 'By Request System' },
                  { icon: Clock, label: 'Fast Response < 1 Jam' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <item.icon className="w-4 h-4 text-accent" />
                    <span className="text-sm text-white/80 font-medium">{item.label}</span>
                  </motion.div>
                ))}
              </div>

              <h2 className="heading-2 text-white mb-6 text-balance">
                Butuh Sparepart Alat Berat? Konsultasi GRATIS Sekarang!
              </h2>
              <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">
                Cukup kirimkan part number, foto, atau deskripsi kebutuhan Anda —
                tim kami akan memberikan penawaran terbaik dalam waktu singkat.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Halo, saya ingin konsultasi kebutuhan sparepart alat berat.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="cta-whatsapp"
                  className="btn-whatsapp text-base px-8 py-4"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat via WhatsApp</span>
                </motion.a>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/contact"
                    id="cta-contact"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-all duration-300 backdrop-blur-sm w-full sm:w-auto"
                  >
                    <span>Isi Form Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
