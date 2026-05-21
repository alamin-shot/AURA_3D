'use client'

import Link from 'next/link'
import { BRAND, PRODUCTS } from '@/config/brand'
import { useCursorContext }            from '@/context/cursor-context'
import AnimatedSection                 from '@/components/animations/animated-section'
import MorphingSVG                     from '@/components/animations/morphing-svg'
import { cn }                          from '@/lib/utils'

// Blob paths for the footer morphing SVG decoration
const BLOB_PATHS = [
  'M44.5,-57.4C56.7,-47.5,64,-31.2,66.7,-14.4C69.4,2.5,67.5,19.9,59.2,33.5C50.9,47,36.2,56.7,19.9,62.2C3.6,67.7,-14.4,69,-30.6,63.2C-46.9,57.4,-61.5,44.5,-68.7,28.1C-75.9,11.7,-75.7,-8.2,-68.2,-24.2C-60.7,-40.2,-45.8,-52.3,-30.6,-61.2C-15.4,-70.1,0,-77.8,14.3,-74.2C28.6,-70.6,32.3,-67.3,44.5,-57.4Z',
  'M37.4,-51.2C47.8,-41.6,55.5,-29.3,59.8,-15.2C64.1,-1.1,65,14.8,59.1,27.7C53.2,40.6,40.5,50.5,26.5,56.7C12.5,62.9,-2.8,65.4,-18.2,62.1C-33.6,58.8,-49.1,49.7,-59.1,36.3C-69.1,22.9,-73.6,5.2,-70.4,-11C-67.2,-27.2,-56.3,-41.9,-42.8,-51.3C-29.3,-60.7,-14.7,-64.8,-0.4,-64.3C13.9,-63.8,27,-60.8,37.4,-51.2Z',
  'M53.3,-64.2C67.4,-53.5,75.8,-36.4,77.2,-19.1C78.6,-1.8,73,15.7,63.5,29.5C54,43.3,40.6,53.4,25.8,60C11,66.6,-5.2,69.7,-21.4,66.8C-37.6,63.9,-53.9,55,-63.9,41.6C-73.9,28.2,-77.6,10.3,-74.8,-6.5C-72,-23.3,-62.7,-39,-50.1,-50C-37.5,-61,-21.8,-67.3,-4.1,-62.5C13.6,-57.7,39.2,-74.9,53.3,-64.2Z',
]

const FOOTER_LINKS = {
  Products: PRODUCTS.map((p) => ({ label: p.name, href: `#${p.id}` })),
  Company:  [
    { label: 'About',      href: '#about' },
    { label: 'Technology', href: '#technology' },
    { label: 'Careers',    href: '#careers' },
    { label: 'Press',      href: '#press' },
  ],
  Support: [
    { label: 'Contact',   href: '#contact' },
    { label: 'Warranty',  href: '#warranty' },
    { label: 'Returns',   href: '#returns' },
    { label: 'Shipping',  href: '#shipping' },
  ],
  Legal: [
    { label: 'Privacy',  href: '#privacy' },
    { label: 'Terms',    href: '#terms' },
    { label: 'Cookies',  href: '#cookies' },
  ],
}

export default function Footer() {
  const { onMouseEnterLink, onMouseLeaveLink } = useCursorContext()

  return (
    <footer className="relative border-t border-[var(--border)] overflow-hidden">
      {/* Background blob decoration */}
      <div
        className="absolute -bottom-20 -left-20 w-80 h-80 opacity-5 text-brand-plasma"
        aria-hidden="true"
      >
        <MorphingSVG
          paths={BLOB_PATHS}
          trigger="auto"
          duration={2.5}
          fill="currentColor"
          viewBox="-100 -100 200 200"
        />
      </div>

      <div className="container-aura py-20 lg:py-24 relative z-10">

        {/* Top row: wordmark + newsletter */}
        <AnimatedSection animation="fadeUp" className="mb-16">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            {/* Brand */}
            <div className="max-w-xs">
              <Link
                href="/"
                className="font-display text-4xl font-bold tracking-[0.25em] text-[var(--text-primary)] hover:text-brand-primary transition-colors"
                onMouseEnter={onMouseEnterLink}
                onMouseLeave={onMouseLeaveLink}
              >
                {BRAND.name}<span className="text-brand-primary">.</span>
              </Link>
              <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                {BRAND.description}
              </p>
            </div>

            {/* Newsletter */}
            <div className="w-full lg:w-auto lg:min-w-[380px]">
              <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-3">
                Stay in the future
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className={cn(
                    'flex-1 px-4 py-3 rounded-full text-sm bg-[var(--surface)] border border-[var(--border)]',
                    'text-[var(--text-primary)] placeholder-[var(--text-muted)]',
                    'focus:outline-none focus:border-brand-primary transition-colors duration-300',
                  )}
                />
                <button
                  className="px-6 py-3 rounded-full bg-brand-primary text-brand-void text-sm font-semibold hover:bg-brand-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                  onMouseEnter={onMouseEnterLink}
                  onMouseLeave={onMouseLeaveLink}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Divider */}
        <div className="border-t border-[var(--border)] mb-16" />

        {/* Link grid */}
        <AnimatedSection
          animation="fadeUp"
          delay={0.1}
          className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16"
        >
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-5">
                {group}
              </h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-brand-primary transition-colors duration-300"
                      onMouseEnter={onMouseEnterLink}
                      onMouseLeave={onMouseLeaveLink}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </AnimatedSection>

        {/* Bottom bar */}
        <AnimatedSection
          animation="fadeIn"
          delay={0.2}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[var(--border)]"
        >
          <p className="text-xs text-[var(--text-muted)] tracking-wide">
            © {BRAND.year} {BRAND.name} Audio Technologies. All rights reserved.
          </p>

          {/* Social links */}
          <div className="flex items-center gap-6">
            {Object.entries(BRAND.social).map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest text-[var(--text-muted)] hover:text-brand-primary transition-colors"
                onMouseEnter={onMouseEnterLink}
                onMouseLeave={onMouseLeaveLink}
              >
                {name}
              </a>
            ))}
          </div>

          {/* Status indicator */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary" />
            </span>
            <span className="text-xs text-[var(--text-muted)] tracking-wide">
              All systems operational
            </span>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  )
}