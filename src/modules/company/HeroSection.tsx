'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { siteConfig } from '@/core/config/site'
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from '@/core/animation/motion'
import {
  ArrowRight,
  ChevronDown,
  Shield,
  Zap,
  MessageCircle,
  CheckCircle,
  Clock,
  Truck,
} from 'lucide-react'

export default function HeroSection() {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Animated orbs */}
      <motion.div
        className="absolute top-20 right-[10%] w-72 h-72 bg-accent/10 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-32 left-[5%] w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* Content */}
      <div className="container-main relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Text */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {/* Badge */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm text-accent font-medium">
                Trusted Heavy Equipment Partner
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="heading-1 text-white mb-6 text-balance"
            >
              Supplier{' '}
              <span className="relative inline-block">
                <span className="gradient-text bg-gradient-to-r from-accent-light to-accent">
                  Sparepart
                </span>
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-accent to-transparent rounded-full"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                />
              </span>{' '}
              Alat Berat Terpercaya
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-white/70 mb-10 max-w-xl leading-relaxed"
            >
              Konsultasi kebutuhan sparepart excavator, bulldozer, wheel loader, dan
              alat berat lainnya. Respons cepat, harga kompetitif, pengiriman ke
              seluruh Indonesia.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-12">
              <motion.a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Halo, saya ingin konsultasi kebutuhan sparepart alat berat.')}`}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-cta-whatsapp"
                className="btn-whatsapp text-base px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-5 h-5" />
                <span>Konsultasi GRATIS</span>
              </motion.a>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/services"
                  id="hero-cta-services"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-all duration-300 backdrop-blur-sm w-full sm:w-auto"
                >
                  <span>Layanan Kami</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Trust indicators */}
            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-4">
              {[
                { icon: Shield, label: 'Trusted Supplier', value: '15+ Tahun' },
                { icon: Clock, label: 'Fast Response', value: '< 1 Jam' },
                { icon: Zap, label: 'By Request', value: 'Custom Order' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center sm:items-start gap-1 text-center sm:text-left"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + i * 0.15, duration: 0.5 }}
                >
                  <item.icon className="w-5 h-5 text-accent mb-1" />
                  <p className="text-white font-semibold text-sm">{item.value}</p>
                  <p className="text-white/50 text-xs">{item.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Visual Card */}
          <motion.div
            className="hidden lg:flex items-center justify-center"
            variants={scaleIn}
            initial="initial"
            animate="animate"
          >
            <div className="relative">
              <motion.div
                className="relative w-[420px] h-[480px] rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/10 p-8 overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              >
                <div className="absolute top-6 left-6 right-6 h-32 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/20 flex items-center justify-center">
                  <Shield className="w-16 h-16 text-white/30" />
                </div>

                <div className="absolute bottom-8 left-6 right-6 space-y-4">
                  {[
                    { label: 'Fast Response', desc: 'Respons dalam 1 jam kerja' },
                    { label: 'By Request System', desc: 'Sparepart sesuai kebutuhan Anda' },
                    { label: 'Nationwide Delivery', desc: 'Pengiriman ke seluruh Indonesia' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.2, duration: 0.5 }}
                    >
                      <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                      <div>
                        <p className="text-white font-semibold text-sm">{item.label}</p>
                        <p className="text-white/40 text-xs">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}

                  <div className="pt-2 flex items-center justify-between">
                    <div>
                      <p className="text-accent font-heading font-bold text-xl">1200+</p>
                      <p className="text-white/40 text-xs">Pelanggan Puas</p>
                    </div>
                    <motion.div
                      className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <ArrowRight className="w-4 h-4 text-accent" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Floating cards */}
              <motion.div
                className="absolute -top-4 -right-8 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/10"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Trusted</p>
                    <p className="text-white/50 text-xs">Supplier</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -left-8 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/10"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Truck className="w-5 h-5 text-primary-300" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Fast Delivery</p>
                    <p className="text-white/50 text-xs">Nationwide</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        {...fadeIn}
      >
        <span className="text-white/40 text-xs">Scroll</span>
        <ChevronDown className="w-5 h-5 text-white/40" />
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
