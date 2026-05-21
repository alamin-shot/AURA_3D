'use client'

import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCursorContext } from '@/context/cursor-context'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/types'

interface NavDesktopProps {
  items: NavItem[]
}

export default function NavDesktop({ items }: NavDesktopProps) {
  const [hovered, setHovered] = useState<string | null>(null)
  const { onMouseEnterLink, onMouseLeaveLink } = useCursorContext()

  return (
    <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
      {items.map((item) => (
        <NavLink
          key={item.href}
          item={item}
          isHovered={hovered === item.href}
          onMouseEnter={() => {
            setHovered(item.href)
            onMouseEnterLink()
          }}
          onMouseLeave={() => {
            setHovered(null)
            onMouseLeaveLink()
          }}
        />
      ))}
    </nav>
  )
}

function NavLink({
  item,
  isHovered,
  onMouseEnter,
  onMouseLeave,
}: {
  item:        NavItem
  isHovered:   boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
}) {
  return (
    <a
      href={item.href}
      className={cn(
        'relative px-4 py-2 text-sm tracking-wide transition-colors duration-300 rounded-full',
        'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:rounded-full',
      )}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Hover pill */}
      <AnimatePresence>
        {isHovered && (
          <motion.span
            layoutId="nav-pill"
            className="absolute inset-0 rounded-full bg-white/6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </AnimatePresence>

      <span className="relative z-10">{item.label}</span>
    </a>
  )
}