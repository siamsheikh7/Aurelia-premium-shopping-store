'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Award, Leaf, Heart, Sparkles, Shield, RotateCcw, Users } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

const values = [
  {
    icon: Award,
    title: 'Exceptional Craftsmanship',
    description: 'Every piece is crafted by master artisans using time-honored techniques passed down through generations.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Materials',
    description: 'We source only the finest natural fibers and materials with respect for the environment and communities.',
  },
  {
    icon: Heart,
    title: 'Timeless Design',
    description: 'Our collections transcend seasons, designed to be cherished for years, not just worn for one.',
  },
  {
    icon: Sparkles,
    title: 'Uncompromising Quality',
    description: 'Rigorous standards at every step ensure each item meets our exacting benchmarks for excellence.',
  },
]

const milestones = [
  { year: '2018', title: 'Founded', description: 'AURELIA was born from a vision to create lasting luxury.' },
  { year: '2019', title: 'First Atelier', description: 'Opened our flagship atelier in Milan, Italy.' },
  { year: '2020', title: 'Sustainable Line', description: 'Launched our first fully traceable, regenerative collection.' },
  { year: '2021', title: 'Global Expansion', description: 'Expanded to New York, London, Tokyo, and Paris.' },
  { year: '2022', title: 'B Corp Certified', description: 'Achieved B Corporation certification for social and environmental performance.' },
  { year: '2023', title: 'Home Collection', description: 'Extended our philosophy to living spaces with AURELIA HOME.' },
  { year: '2024', title: 'Performance Wear', description: 'Introduced AURELIA PERFORMANCE for active lifestyles.' },
]

const team = [
  { name: 'Elena Rossi', role: 'Founder & Creative Director', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face' },
  { name: 'Marcus Chen', role: 'CEO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face' },
  { name: 'Sofia Andersson', role: 'Head of Sustainability', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face' },
  { name: 'James Mitchell', role: 'Head of Artisan Partnerships', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face' },
]

export function AboutPage() {
  return (
    <div className="flex flex-col">
      <section className="relative min-h-[60vh] lg:min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=1080&fit=crop"
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-950/80 via-primary-950/40 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-3xl"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-6"
            >
              Our Story
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-display font-medium tracking-tight text-white text-display-xl lg:text-display-lg mb-6 leading-tight"
            >
              Crafted for the Modern Wardrobe
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg lg:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed"
            >
              Founded on the belief that true luxury endures. We create pieces that transcend seasons, crafted with integrity and designed to be cherished for generations.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white" aria-labelledby="mission-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 id="mission-heading" className="font-display font-medium tracking-tight text-primary-900 text-display-md lg:text-display-lg mb-4">
              Our Philosophy
            </h2>
            <p className="text-body-lg text-primary-600">
              We believe that the most luxurious thing you can own is time. Time to choose well. Time to wear long. Time to pass on. Every decision we make—from the fibers we source to the hands that stitch each seam—is guided by this principle.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="text-center p-6 lg:p-8"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary-50 flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-primary-900" />
                </div>
                <h3 className="font-display font-medium text-primary-900 text-lg lg:text-xl mb-3">
                  {value.title}
                </h3>
                <p className="text-primary-600 leading-relaxed">{value.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-primary-50" aria-labelledby="journey-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 id="journey-heading" className="font-display font-medium tracking-tight text-primary-900 text-display-md lg:text-display-lg mb-4">
              Our Journey
            </h2>
            <p className="text-body-lg text-primary-600">
              From a small atelier to a global community, each milestone represents our commitment to enduring quality.
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 -translate-x-1/2" />

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                className={cn(
                  'relative mb-12 lg:mb-16 flex',
                  index % 2 === 0 ? 'lg:justify-end lg:pr-12' : 'lg:pl-12'
                )}
              >
                <div className={cn(
                  'flex-1 lg:w-1/2',
                  index % 2 === 0 ? 'text-right' : ''
                )}>
                  <div className={cn(
                    'inline-block bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-primary-100',
                    index % 2 === 0 ? 'lg:mr-8' : 'lg:ml-8'
                  )}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-display font-bold text-accent-600 text-2xl lg:text-3xl">
                        {milestone.year}
                      </span>
                      <span className="w-12 h-px bg-primary-200" />
                    </div>
                    <h3 className="font-display font-medium text-primary-900 text-lg lg:text-xl mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-primary-600">{milestone.description}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 top-4 w-3 h-3 bg-accent-500 rounded-full border-4 border-white -translate-x-1/2 z-10 lg:left-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white" aria-labelledby="team-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 id="team-heading" className="font-display font-medium tracking-tight text-primary-900 text-display-md lg:text-display-lg mb-4">
              Meet Our Team
            </h2>
            <p className="text-body-lg text-primary-600">
              A diverse group of visionaries united by a passion for craftsmanship and sustainable luxury.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {team.map((member, index) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="text-center"
              >
                <div className="relative w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
                <h3 className="font-medium text-primary-900 mb-1">{member.name}</h3>
                <p className="text-sm text-primary-500">{member.role}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-primary-950" aria-labelledby="commitment-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 id="commitment-heading" className="font-display font-medium tracking-tight text-white text-display-md lg:text-display-lg mb-4">
              Our Commitments
            </h2>
            <p className="text-white/70 text-lg">
              Luxury shouldn&apos;t come at the cost of our planet or people.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { icon: Leaf, title: 'Carbon Neutral', description: 'Certified carbon neutral operations since 2022.' },
              { icon: Shield, title: 'Ethical Sourcing', description: '100% traceable supply chain with fair wages.' },
              { icon: RotateCcw, title: 'Circular Design', description: 'Repair, resale, and recycling programs.' },
              { icon: Users, title: 'Community Impact', description: 'Supporting artisan communities worldwide.' },
            ].map((commitment, index) => (
              <motion.div
                key={commitment.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="text-center p-6 lg:p-8"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/10 flex items-center justify-center">
                  <commitment.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display font-medium text-white text-lg lg:text-xl mb-3">
                  {commitment.title}
                </h3>
                <p className="text-white/60 leading-relaxed">{commitment.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-t border-primary-100" aria-labelledby="cta-heading">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-2xl mx-auto"
          >
            <h2 id="cta-heading" className="font-display font-medium tracking-tight text-primary-900 text-display-md lg:text-display-lg mb-4">
              Experience the Difference
            </h2>
            <p className="text-body-lg text-primary-600 mb-8">
              Discover pieces crafted with intention, designed to last, and made to be loved.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary-900 text-white font-medium hover:bg-primary-800 transition-colors"
              >
                Shop Collection
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="/sustainability"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-primary-900 text-primary-900 font-medium hover:bg-primary-50 transition-colors"
              >
                Our Impact
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}