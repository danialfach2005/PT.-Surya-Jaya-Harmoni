import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-900 via-primary-800 to-primary">
      <div className="text-center px-4">
        <p className="font-heading font-bold text-8xl sm:text-9xl text-accent/20 mb-4">404</p>
        <h1 className="heading-2 text-white mb-4">Halaman Tidak Ditemukan</h1>
        <p className="text-lg text-white/60 max-w-md mx-auto mb-10">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-whatsapp">
            <Home className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Lihat Layanan</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
