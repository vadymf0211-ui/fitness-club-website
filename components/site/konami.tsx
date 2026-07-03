'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const KONAMI = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a',
]

export function KonamiBeastMode() {
  const [beast, setBeast] = useState(false)
  const [banner, setBanner] = useState(false)

  useEffect(() => {
    let idx = 0
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === KONAMI[idx]) {
        idx++
        if (idx === KONAMI.length) {
          idx = 0
          setBeast((prev) => {
            const next = !prev
            document.documentElement.classList.toggle('beast-mode', next)
            return next
          })
          setBanner(true)
          setTimeout(() => setBanner(false), 2600)
        }
      } else {
        idx = key === KONAMI[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <AnimatePresence>
      {banner && (
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.4, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 16 }}
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center"
          role="status"
        >
          <div className="bg-primary px-8 py-4 text-center">
            <p className="font-display text-4xl uppercase tracking-tight text-primary-foreground md:text-6xl">
              {beast ? 'Режим зверя: ВКЛ' : 'Режим зверя: ВЫКЛ'}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
