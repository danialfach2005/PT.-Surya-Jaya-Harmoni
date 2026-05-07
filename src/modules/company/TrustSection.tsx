'use client'

import { motion } from 'framer-motion'
import Reveal from '@/shared/components/Reveal'
import { staggerContainer, fadeInUp } from '@/core/animation/motion'
import {
  Shield,
  Clock,
  HeadphonesIcon,
  BadgeCheck,
  Truck,
  Wallet,
} from 'lucide-react'

const features = [
  {
    icon: BadgeCheck,
    title: 'Kualitas OEM Grade',
    description:
      'Semua sparepart yang kami sediakan memenuhi standar Original Equipment Manufacturer dengan sertifikasi kualitas internasional.',
    color: 'from-primary to-accent',
  },
  {
    icon: Clock,
    title: 'Fast Response < 1 Jam',
    description:
      'Tim kami merespons setiap inquiry dalam waktu kurang dari 1 jam kerja. Kebutuhan Anda adalah prioritas kami.',
    color: 'from-amber-500 to-orange-400',
  },
  {
    icon: Wallet,
    title: 'Harga Kompetitif',
    description:
      'Langsung dari jaringan distributor tanpa perantara. Dapatkan penawaran harga terbaik untuk kebutuhan Anda.',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    icon: Truck,
    title: 'Pengiriman Nasional',
    description:
      'Pengiriman cepat ke seluruh Indonesia melalui jalur darat, laut, dan udara. Packing aman & terjamin.',
    color: 'from-purple-500 to-pink-400',
  },
  {
    icon: Shield,
    title: 'Garansi Resmi',
    description:
      'Setiap sparepart didukung garansi resmi. Penggantian gratis untuk cacat produksi demi kepuasan pelanggan.',
    color: 'from-emerald-500 to-teal-400',
  },
  {
    icon: HeadphonesIcon,
    title: 'Konsultasi 24/7',
    description:
      'Tim teknis berpengalaman siap membantu konsultasi dan pemilihan sparepart yang tepat untuk alat berat Anda.',
    color: 'from-rose-500 to-red-400',
  },
]

export default function TrustSection() {
  return (
    <section id="trust-section" className="section-padding bg-white">
      <div className="container-main">
        <Reveal>
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 mb-4">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary-700 font-semibold">Trusted Supplier</span>
            </div>
            <h2 className="heading-2 text-neutral-900 mb-4">
              Mengapa Memilih <span className="gradient-text">Kami?</span>
            </h2>
            <p className="text-body max-w-2xl mx-auto">
              Lebih dari sekedar supplier — kami adalah mitra strategis yang memahami
              kebutuhan operasional alat berat Anda dan berkomitmen memberikan yang terbaik.
            </p>
          </div>
        </Reveal>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="card p-6 group h-full"
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            >
              <motion.div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5`}
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </motion.div>
              <h3 className="font-heading font-semibold text-lg text-neutral-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
