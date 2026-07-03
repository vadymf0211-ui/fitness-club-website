'use client'

import { motion } from 'framer-motion'
import { TextReveal } from '@/components/site/reveal'

const images = [
  { src: '/images/gallery/rack.png', alt: 'Ряд стальных силовых стоек с нагруженными штангами', tall: true, label: 'Железный этаж' },
  { src: '/images/gallery/dumbbells.png', alt: 'Стойка с тяжёлыми гантелями в драматичном освещении', tall: false, label: 'Свободные веса' },
  { src: '/images/gallery/ring.png', alt: 'Боксёрский ринг и тяжёлые мешки в боевой зоне', tall: true, label: 'Боевая зона' },
  { src: '/images/gallery/sled.png', alt: 'Атлет толкает нагруженные сани по крытой дорожке', tall: false, label: 'Машинное отделение' },
]

export function Gallery() {
  return (
    <section className="clip-diagonal bg-card py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.35em] text-primary">Галерея зала</p>
        <TextReveal
          text="Загляни внутрь квартала"
          className="mt-3 max-w-2xl text-balance font-display text-5xl uppercase leading-[0.95] tracking-tight md:text-7xl"
        />

        <div className="mt-14 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {images.map((img, i) => (
            <motion.figure
              key={img.src}
              initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.33, 1, 0.68, 1] }}
              className={`group relative overflow-hidden ${img.tall ? 'row-span-2 aspect-[3/5]' : 'aspect-[3/2] self-end'}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <figcaption className="absolute bottom-0 left-0 translate-y-full p-4 font-display text-xl uppercase tracking-tight transition-transform duration-300 group-hover:translate-y-0">
                {img.label}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
