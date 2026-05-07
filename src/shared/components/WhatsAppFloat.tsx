'use client'

import { useState, useEffect } from 'react'
import { siteConfig } from '@/core/config/site'
import { cn } from '@/core/utils/helpers'
import { MessageCircle, X } from 'lucide-react'

export default function WhatsAppFloat() {
  const [isVisible, setIsVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000)
    const tooltipTimer = setTimeout(() => setShowTooltip(true), 5000)
    return () => {
      clearTimeout(timer)
      clearTimeout(tooltipTimer)
    }
  }, [])

  const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    'Halo PT. Surya Jaya Harmoni, saya tertarik dengan produk sparepart alat berat Anda. Bisa info lebih lanjut?'
  )}`

  return (
    <div
      id="whatsapp-float"
      className={cn(
        'fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 transition-all duration-700',
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
      )}
    >
      {/* Tooltip */}
      {showTooltip && (
        <div className="relative animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl border border-neutral-100 p-4 max-w-[260px]">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
              aria-label="Close tooltip"
            >
              <X className="w-3 h-3 text-neutral-500" />
            </button>
            <p className="text-sm text-neutral-700 font-medium">
              Ada pertanyaan? 💬
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              Chat langsung dengan tim kami via WhatsApp
            </p>
          </div>
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r border-b border-neutral-100 rotate-45" />
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative"
        aria-label="Chat via WhatsApp"
      >
        {/* Pulse ring */}
        <div className="absolute inset-0 rounded-full bg-whatsapp/30 animate-ping" />
        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-whatsapp shadow-lg shadow-whatsapp/30 flex items-center justify-center hover:scale-110 hover:shadow-xl hover:shadow-whatsapp/40 transition-all duration-300">
          <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
        </div>
      </a>
    </div>
  )
}
