'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Magnetic } from '@/components/site/magnetic'

const links = [
  { href: '/', label: 'Главная' },
  { href: '/trainers', label: 'Тренеры' },
  { href: '/membership', label: 'Абонементы' },
  { href: '/schedule', label: 'Расписание' },
  { href: '/contact', label: 'Контакты' },
]

export function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[75] transition-colors duration-300 ${
        scrolled || open ? 'bg-background/90 backdrop-blur-md border-b border-border' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center bg-primary font-display text-lg text-primary-foreground">
            ID
          </span>
          <span className="font-display text-xl uppercase tracking-tight md:text-2xl">
            Iron<span className="text-primary">District</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Magnetic strength={0.25}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  className={`px-4 py-2 text-sm font-semibold uppercase tracking-widest transition-colors ${
                    pathname === link.href ? 'text-primary' : 'text-foreground hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              </Magnetic>
            </li>
          ))}
          <li>
            <Magnetic>
              <Link
                href="/membership"
                className="ml-3 inline-block bg-primary px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-105"
              >
                Вступить
              </Link>
            </Magnetic>
          </li>
        </ul>

        <button
          type="button"
          className="flex size-10 items-center justify-center md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        >
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-border md:hidden"
          >
            <ul className="flex flex-col px-4 pb-6 pt-2">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className={`block py-3 font-display text-3xl uppercase tracking-tight ${
                      pathname === link.href ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <li className="mt-4">
                <Link
                  href="/membership"
                  className="inline-block bg-primary px-6 py-3 font-bold uppercase tracking-widest text-primary-foreground"
                >
                  Вступить
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
