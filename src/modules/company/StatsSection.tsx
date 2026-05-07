'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from '@/shared/components/Reveal'
import { staggerContainer, fadeInUp } from '@/core/animation/motion'

const stats = [
  { value: 500, suffix: '+', label: 'Produk Tersedia' },
  { value: 1200, suffix: '+', label: 'Pelanggan Puas' },
  { value: 15, suffix: '+', label: 'Tahun Pengalaman' },
  { value: 34, suffix: '', label: 'Provinsi Terjangkau' },
]

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span
      ref={ref}
      className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl gradient-text"
    >
      {count.toLocaleString('id-ID')}
      {suffix}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section id="stats-section" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container-main relative z-10">
        <Reveal>
          <div className="text-center mb-14">
            <h2 className="heading-2 text-white mb-4">
              Angka yang <span className="text-accent">Berbicara</span>
            </h2>
            <p className="text-lg text-white/60 max-w-xl mx-auto">
              Kepercayaan ribuan pelanggan menjadi bukti komitmen kami dalam menyediakan
              sparepart alat berat berkualitas.
            </p>
          </div>
        </Reveal>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={fadeInUp} className="text-center">
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <p className="text-white/50 text-sm mt-2 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
