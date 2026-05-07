'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import Reveal from '@/shared/components/Reveal'
import { siteConfig } from '@/core/config/site'
import { staggerContainer, fadeInUp } from '@/core/animation/motion'
import {
  Wrench,
  HeadphonesIcon,
  Link2,
  ArrowRight,
  MessageCircle,
  CheckCircle,
} from 'lucide-react'

const services = [
  {
    icon: Wrench,
    title: 'Penyediaan Sparepart',
    subtitle: 'By Request System',
    description:
      'Kami menyediakan sparepart alat berat sesuai kebutuhan Anda. Cukup kirimkan part number, foto, atau deskripsi komponen yang diperlukan — tim kami akan mencarikan yang terbaik.',
    highlights: [
      'Excavator, Bulldozer, Wheel Loader',
      'Komatsu, Caterpillar, Hitachi, Kobelco',
      'Hydraulic, Engine, Undercarriage',
      'OEM & aftermarket grade',
    ],
    color: 'from-primary to-accent',
    bgColor: 'bg-primary-50',
  },
  {
    icon: HeadphonesIcon,
    title: 'Konsultasi Teknis',
    subtitle: 'Expert Advisory',
    description:
      'Tim teknis kami yang berpengalaman siap membantu Anda mengidentifikasi kebutuhan sparepart yang tepat. Konsultasi gratis tanpa komitmen untuk memastikan Anda mendapat komponen yang sesuai.',
    highlights: [
      'Identifikasi part number',
      'Rekomendasi komponen alternatif',
      'Analisis kebutuhan maintenance',
      'Konsultasi gratis via WhatsApp',
    ],
    color: 'from-blue-500 to-cyan-400',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Link2,
    title: 'Supply Chain Support',
    subtitle: 'Reliable Partner',
    description:
      'Kami menjadi mitra supply chain yang andal untuk perusahaan konstruksi, pertambangan, dan rental alat berat. Sistem pengadaan terstruktur dengan pengiriman tepat waktu ke seluruh Indonesia.',
    highlights: [
      'Kontrak supply jangka panjang',
      'Sistem PO & Invoice profesional',
      'Pengiriman terjadwal nasional',
      'Stok prioritas untuk mitra tetap',
    ],
    color: 'from-purple-500 to-pink-400',
    bgColor: 'bg-purple-50',
  },
]

export default function ServicesSection() {
  return (
    <section id="services-section" className="section-padding bg-neutral-50">
      <div className="container-main">
        <Reveal>
          <div className="text-center mb-14">
            <span className="badge mb-4 inline-flex">Layanan Kami</span>
            <h2 className="heading-2 text-neutral-900 mb-4">
              Solusi <span className="gradient-text">Lengkap</span> untuk Alat Berat Anda
            </h2>
            <p className="text-body max-w-2xl mx-auto">
              Kami tidak hanya menjual sparepart — kami memberikan solusi end-to-end
              untuk menjaga produktivitas operasional alat berat Anda.
            </p>
          </div>
        </Reveal>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="card p-8 h-full flex flex-col group"
              whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            >
              <motion.div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                <service.icon className="w-7 h-7 text-white" />
              </motion.div>

              <div className="mb-1">
                <span
                  className={`text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md ${service.bgColor}`}
                >
                  {service.subtitle}
                </span>
              </div>

              <h3 className="font-heading font-bold text-xl text-neutral-900 mt-3 mb-3">
                {service.title}
              </h3>

              <p className="text-sm text-neutral-500 leading-relaxed mb-6">
                {service.description}
              </p>

              <ul className="space-y-2.5 mb-8 flex-1">
                {service.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-neutral-600">{item}</span>
                  </li>
                ))}
              </ul>

              <motion.a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Halo, saya tertarik dengan layanan: ${service.title}. Bisa info lebih lanjut?`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-sm w-full"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Konsultasi Sekarang</span>
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        <Reveal delay={0.4}>
          <div className="text-center mt-12">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/services" className="btn-secondary" id="view-all-services">
                <span>Lihat Selengkapnya</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
