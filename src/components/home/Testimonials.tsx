'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    location: 'New York, NY',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'The cashmere turtleneck is the softest thing I\'ve ever worn. It\'s become my daily uniform for winter. The quality is truly exceptional - you can feel the difference in every stitch.',
    product: 'Cashmere Turtleneck Sweater',
  },
  {
    id: 2,
    name: 'James Chen',
    location: 'San Francisco, CA',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'I\'ve purchased three pairs of the Japanese selvedge denim over the years. Each pair develops its own character and the fit is impeccable. This is denim done right.',
    product: 'Japanese Selvedge Denim Jeans',
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    location: 'Miami, FL',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'The structured leather tote has been my work bag for two years now. It\'s aged beautifully - the leather has developed the most gorgeous patina. Still gets compliments every week.',
    product: 'Structured Leather Tote Bag',
  },
  {
    id: 4,
    name: 'Michael Thompson',
    location: 'Chicago, IL',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'The Italian leather Chelsea boots are the most comfortable dress boots I\'ve owned. Broke them in within a week and they\'ve held up perfectly through Chicago winters. Worth every penny.',
    product: 'Italian Leather Chelsea Boots',
  },
  {
    id: 5,
    name: 'Victoria Hayes',
    location: 'Boston, MA',
    avatar: 'https://images.unsplash.com/photo-1489453928580-63260a0ed90a?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'I bought the wool-cashmere wrap coat last season and it\'s the only coat I reach for. The wrap silhouette is so flattering and the fabric is substantial without being heavy. Pure luxury.',
    product: 'Wool-Cashmere Wrap Coat',
  },
  {
    id: 6,
    name: 'David Park',
    location: 'Seattle, WA',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    text: 'The merino wool base layer set changed how I think about travel. Wore it on a week-long trip with no washing needed - no odor, perfect temperature regulation. Incredible engineering.',
    product: 'Technical Merino Base Layer Set',
  },
]

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-primary-50" aria-labelledby="testimonials-heading">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 id="testimonials-heading" className="font-display font-medium tracking-tight text-primary-900 text-display-md lg:text-display-lg mb-4">
            Trusted by Discerning Customers
          </h2>
          <p className="text-body-lg text-primary-600">
            Real experiences from our community of style-conscious individuals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-primary-100 hover:shadow-lg transition-shadow duration-normal"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }, (_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent-500 text-accent-500" />
                ))}
              </div>

              <Quote className="w-8 h-8 text-primary-200 mb-4" aria-hidden="true" />

              <blockquote className="text-primary-600 leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4 pt-4 border-t border-primary-100">
                <img
                  src={testimonial.avatar}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-primary-900">{testimonial.name}</p>
                  <p className="text-sm text-primary-500">{testimonial.location}</p>
                </div>
              </div>

              <p className="mt-4 text-sm text-accent-600 font-medium">{testimonial.product}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mt-12"
        >
          <a
            href="/reviews"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border-2 border-primary-900 text-primary-900 font-medium hover:bg-primary-50 transition-colors"
          >
            Read All Reviews
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}