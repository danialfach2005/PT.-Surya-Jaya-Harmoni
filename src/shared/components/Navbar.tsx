'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '@/core/config/site'
import { cn } from '@/core/utils/helpers'
import { navbarVariants } from '@/core/animation/motion'
import { Menu, X, Wrench, Phone } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const isHome = pathname === '/'
  const showSolid = scrolled || !isHome

  return (
    <motion.nav
      id="main-navbar"
      className="fixed top-0 left-0 right-0 z-50"
      initial={isHome ? 'transparent' : 'solid'}
      animate={showSolid ? 'solid' : 'transparent'}
      variants={navbarVariants}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className={cn('container-main transition-all duration-300', scrolled ? 'py-2' : 'py-4')}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" id="logo-link">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center shadow-glow group-hover:shadow-cta transition-shadow duration-300">
                <Wrench className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </motion.div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-sm sm:text-base text-white leading-tight">
                PT. Surya Jaya Harmoni
              </span>
              <span className="font-heading font-bold text-sm sm:text-base text-accent leading-tight">
                SJH
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                id={`nav-${item.href.replace('/', '') || 'home'}`}
                className="relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300"
              >
                <span
                  className={cn(
                    'relative z-10',
                    pathname === item.href ? 'text-white' : 'text-white/70 hover:text-white'
                  )}
                >
                  {item.label}
                </span>
                {pathname === item.href && (
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-white/15"
                    layoutId="navbar-active"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Halo, saya ingin konsultasi kebutuhan sparepart alat berat.')}`}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-whatsapp-btn"
              className="btn-whatsapp text-sm px-4 py-2.5"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-4 h-4" />
              <span>Hubungi Kami</span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
            id="mobile-menu-btn"
            aria-label="Toggle menu"
            whileTap={{ scale: 0.9 }}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="lg:hidden overflow-hidden"
            >
              <div className="bg-primary-900/90 backdrop-blur-xl rounded-2xl border border-white/10 p-4 space-y-1">
                {siteConfig.nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        'block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300',
                        pathname === item.href
                          ? 'bg-white/15 text-white'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="pt-3 border-t border-white/10">
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full text-sm"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Hubungi via WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
