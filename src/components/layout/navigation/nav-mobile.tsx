'use client'

import { useEffect, useRef } from 'react'
import { motion }            from 'framer-motion'
import { gsap, registerGSAPPlugins } from '@/lib/gsap/config'
import { BRAND }             from '@/config/brand'
import { cn }                from '@/lib/utils'
import type { NavItem }      from '@/types'

interface NavMobileProps {
  items:    NavItem[]
  onClose:  () => void
}

export default function NavMobile({ items, onClose }: NavMobileProps) {
  const listRef = useRef<HTMLUListElement>(null)

  // Stagger in the links via GSAP
  useEffect(() => {
    registerGSAPPlugins()
    const items = listRef.current?.querySelectorAll('li')
    if (!items?.length) return

    gsap.fromTo(
      items,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power3.out',
        delay: 0.2,
      },
    )
  }, [])

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <motion.div
        className="fixed top-0 right-0 bottom-0 z-50 w-[min(380px,90vw)] glass border-l border-[var(--border)] flex flex-col"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 35 }}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-[var(--border)]">
          <span className="font-display text-xl font-bold tracking-[0.25em] text-[var(--text-primary)]">
            {BRAND.name}<span className="text-brand-primary">.</span>
          </span>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/8 transition-colors text-[var(--text-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            aria-label="Close navigation"
          >
            ✕
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 overflow-y-auto px-8 py-10" aria-label="Mobile navigation links">
          <ul ref={listRef} className="flex flex-col gap-1">
            {items.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    'flex items-center justify-between py-4 border-b border-[var(--border-subtle)]',
                    'text-[var(--text-primary)] hover:text-brand-primary transition-colors duration-300',
                    'text-2xl font-display font-medium tracking-wide group',
                    'focus-visible:outline-none focus-visible:text-brand-primary',
                  )}
                  onClick={onClose}
                >
                  <span>{item.label}</span>
                  <span
                    className="text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-[-8px] group-hover:translate-x-0 transition-transform"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer inside drawer */}
        <div className="px-8 py-8 border-t border-[var(--border)]">
          <p className="text-xs text-[var(--text-muted)] tracking-widest uppercase mb-4">
            {BRAND.tagline}
          </p>
          <div className="flex gap-4">
            {Object.entries(BRAND.social).map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[var(--text-secondary)] hover:text-brand-primary transition-colors capitalize tracking-widest"
              >
                {name}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  )
}