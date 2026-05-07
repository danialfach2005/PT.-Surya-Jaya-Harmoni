import type { Metadata } from 'next'
import SectionReveal from '@/shared/components/SectionReveal'
import { Shield, Target, Eye, Users, Award, Globe, Wrench, TrendingUp } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description: 'PT. Surya Jaya Harmoni — Supplier sparepart alat berat berpengalaman lebih dari 15 tahun. Kenali visi, misi, dan komitmen kami.',
}

const values = [
  { icon: Shield, title: 'Integritas', desc: 'Kejujuran dan transparansi dalam setiap transaksi.' },
  { icon: Award, title: 'Kualitas', desc: 'Hanya menyediakan produk berstandar OEM.' },
  { icon: Users, title: 'Kemitraan', desc: 'Membangun hubungan jangka panjang yang saling menguntungkan.' },
  { icon: TrendingUp, title: 'Inovasi', desc: 'Terus berkembang mengikuti teknologi terbaru.' },
]

const milestones = [
  { year: '2009', title: 'Didirikan', desc: 'PT. Surya Jaya Harmoni didirikan di Jakarta.' },
  { year: '2013', title: 'Ekspansi', desc: 'Memperluas jaringan ke Kalimantan dan Sumatera.' },
  { year: '2017', title: '1000 Pelanggan', desc: 'Melayani lebih dari 1000 pelanggan aktif.' },
  { year: '2021', title: 'Digitalisasi', desc: 'Meluncurkan platform digital untuk pemesanan.' },
  { year: '2024', title: 'Market Leader', desc: 'Menjadi salah satu supplier terbesar di Indonesia.' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pb-16">
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 bg-gradient-to-br from-primary-900 via-primary-800 to-primary overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="container-main relative z-10">
          <SectionReveal>
            <span className="badge bg-white/10 text-accent border-0 mb-4 inline-flex">Tentang Kami</span>
            <h1 className="heading-1 text-white mb-4">Membangun Kepercayaan<br /><span className="text-accent">Sejak 2009</span></h1>
            <p className="text-lg text-white/60 max-w-2xl">Lebih dari 15 tahun pengalaman menyediakan sparepart alat berat berkualitas tinggi untuk industri pertambangan, konstruksi, dan infrastruktur di Indonesia.</p>
          </SectionReveal>
        </div>
      </section>

      {/* About */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <div>
                <span className="badge mb-4 inline-flex">Profil Perusahaan</span>
                <h2 className="heading-2 text-neutral-900 mb-6">Partner <span className="gradient-text">Terpercaya</span> untuk Alat Berat Anda</h2>
                <div className="space-y-4 text-body">
                  <p>PT. Surya Jaya Harmoni adalah perusahaan supplier sparepart alat berat yang telah berdiri sejak tahun 2009. Kami menyediakan berbagai macam komponen untuk excavator, bulldozer, wheel loader, dump truck, dan alat berat lainnya.</p>
                  <p>Dengan jaringan supply chain yang kuat dan tim teknis berpengalaman, kami mampu menyediakan sparepart berkualitas OEM dengan harga kompetitif dan pengiriman cepat ke seluruh Indonesia.</p>
                  <p>Komitmen kami adalah menjadi mitra strategis yang membantu pelanggan menjaga produktivitas dan efisiensi operasional alat berat mereka.</p>
                </div>
              </div>
            </SectionReveal>
            <SectionReveal delay={200}>
              <div className="relative">
                <div className="rounded-3xl bg-gradient-to-br from-primary-50 to-primary-100/50 p-12 flex items-center justify-center aspect-[4/3]">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <Wrench className="w-12 h-12 text-primary/40" />
                    </div>
                    <p className="font-heading font-bold text-5xl gradient-text mb-2">15+</p>
                    <p className="text-neutral-500 font-medium">Tahun Pengalaman</p>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-card p-4 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><Globe className="w-5 h-5 text-primary" /></div>
                    <div><p className="font-semibold text-sm">34 Provinsi</p><p className="text-xs text-neutral-500">Jangkauan</p></div>
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Vision Mission */}
      <section className="section-padding bg-neutral-50">
        <div className="container-main">
          <div className="grid md:grid-cols-2 gap-8">
            <SectionReveal>
              <div className="card p-8 h-full">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-5">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h3 className="heading-3 text-neutral-900 mb-4">Visi</h3>
                <p className="text-body">Menjadi supplier sparepart alat berat terdepan dan terpercaya di Indonesia, yang dikenal karena kualitas produk, layanan prima, dan kontribusi nyata terhadap kemajuan industri nasional.</p>
              </div>
            </SectionReveal>
            <SectionReveal delay={150}>
              <div className="card p-8 h-full">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-5">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="heading-3 text-neutral-900 mb-4">Misi</h3>
                <ul className="space-y-3 text-body">
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" /><span>Menyediakan sparepart berkualitas OEM dengan harga kompetitif</span></li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" /><span>Memberikan layanan konsultasi teknis yang profesional</span></li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" /><span>Menjamin ketersediaan stok dan pengiriman tepat waktu</span></li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" /><span>Membangun kemitraan jangka panjang berbasis kepercayaan</span></li>
                </ul>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <SectionReveal>
            <div className="text-center mb-14">
              <span className="badge mb-4 inline-flex">Nilai Kami</span>
              <h2 className="heading-2 text-neutral-900">Pondasi <span className="gradient-text">Kepercayaan</span></h2>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <SectionReveal key={i} delay={i * 100}>
                <div className="text-center p-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-100 transition-colors">
                    <v.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="font-heading font-semibold text-neutral-900 mb-2">{v.title}</h4>
                  <p className="text-sm text-neutral-500">{v.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-neutral-50">
        <div className="container-main">
          <SectionReveal>
            <div className="text-center mb-14">
              <span className="badge mb-4 inline-flex">Perjalanan</span>
              <h2 className="heading-2 text-neutral-900">Milestone <span className="gradient-text">Kami</span></h2>
            </div>
          </SectionReveal>
          <div className="max-w-2xl mx-auto">
            {milestones.map((m, i) => (
              <SectionReveal key={i} delay={i * 100}>
                <div className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0">
                      <span className="text-white font-bold text-xs">{m.year}</span>
                    </div>
                    {i < milestones.length - 1 && <div className="w-0.5 flex-1 bg-primary-100 mt-2" />}
                  </div>
                  <div className="pb-8">
                    <h4 className="font-heading font-semibold text-neutral-900 mb-1">{m.title}</h4>
                    <p className="text-sm text-neutral-500">{m.desc}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
