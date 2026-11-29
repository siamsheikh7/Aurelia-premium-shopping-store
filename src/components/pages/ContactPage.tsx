'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send, Check } from 'lucide-react'
import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { Textarea } from '@/components/common/Input'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { showToast } from '@/components/common/Toast'

const contactSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

const subjects = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'orders', label: 'Order Support' },
  { value: 'returns', label: 'Returns & Exchanges' },
  { value: 'products', label: 'Product Questions' },
  { value: 'wholesale', label: 'Wholesale & Corporate' },
  { value: 'press', label: 'Press & Media' },
  { value: 'careers', label: 'Careers' },
  { value: 'other', label: 'Other' },
]

const faqs = [
  {
    question: 'What is your shipping policy?',
    answer: 'We offer free standard shipping on orders over $500. Standard shipping (3-5 business days) is $15, express (1-2 days) is $25, and overnight is $50. International shipping rates vary by destination.',
  },
  {
    question: 'How do I return an item?',
    answer: 'Returns are free within 30 days for full-price items. Items must be unworn, unwashed, with original tags attached. Use our returns portal to generate a prepaid label. Refunds process within 5-10 business days.',
  },
  {
    question: 'Do you offer gift wrapping?',
    answer: 'Yes, complimentary gift wrapping is available at checkout. You can also include a personalized message. Our signature gift boxes make every order feel special.',
  },
  {
    question: 'How do I care for cashmere and merino wool?',
    answer: 'Hand wash in cold water with mild detergent, or dry clean. Lay flat to dry away from direct heat. Store folded, not hung. Use a cashmere comb to remove pills gently.',
  },
  {
    question: 'Can I modify or cancel my order?',
    answer: 'Orders can be modified or cancelled within 1 hour of placement. After that, they enter processing and cannot be changed. Contact us immediately if you need to make changes.',
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Yes, we ship to over 50 countries. Duties and taxes are calculated at checkout for most destinations. Delivery times vary by location (typically 5-10 business days).',
  },
]

const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    details: ['support@aurelia.com', 'orders@aurelia.com', 'press@aurelia.com'],
    hours: 'Mon-Fri: 9am-6pm EST',
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['+1 (800) 555-AURELIA', '+1 (800) 555-2873'],
    hours: 'Mon-Fri: 9am-5pm EST',
  },
  {
    icon: MapPin,
    title: 'Visit Our Flagship',
    details: ['123 Madison Avenue', 'New York, NY 10016', 'United States'],
    hours: 'Mon-Sat: 10am-7pm, Sun: 11am-6pm',
  },
]

export function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) })

  const onSubmit = async () => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    await new Promise(r => setTimeout(r, 1500))

    // Simulate success
    setSubmitStatus('success')
    setIsSubmitting(false)
    showToast('Thank you for your message! We\'ll get back to you within 24 hours.', { type: 'success' })
    reset()
  }

  return (
    <div className="py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-md lg:text-display-lg mb-4">
            Get In Touch
          </h1>
          <p className="text-body-lg text-primary-600">
            Have a question? We&apos;d love to hear from you. Our team is here to help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <h2 className="font-display font-medium text-primary-900 text-xl lg:text-2xl mb-8">
              Contact Information
            </h2>

            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-6 bg-primary-50 rounded-2xl"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-primary-900" />
                    </div>
                    <div>
                      <h3 className="font-medium text-primary-900 mb-2">{info.title}</h3>
                      <div className="space-y-1 text-primary-600">
                        {info.details.map((detail, i) => (
                          <p key={i}>{detail}</p>
                        ))}
                      </div>
                      <p className="text-sm text-primary-400 mt-3">{info.hours}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="p-6 bg-primary-950 rounded-2xl text-white"
              >
                <h3 className="font-display font-medium text-white text-xl mb-4">
                  Prefer to Chat?
                </h3>
                <p className="text-white/70 mb-4">
                  Our virtual styling team is available for personalized recommendations and fit advice.
                </p>
                <Button variant="secondary" size="lg">
                  Start Live Chat
                  <Send className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <h2 className="font-display font-medium text-primary-900 text-xl lg:text-2xl mb-8">
              Send Us a Message
            </h2>

            {submitStatus === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 bg-green-50 border border-green-200 rounded-2xl text-center"
              >
                <Check className="w-12 h-12 mx-auto mb-4 text-green-600" />
                <h3 className="font-display font-medium text-green-800 text-xl mb-2">
                  Message Sent!
                </h3>
                <p className="text-green-700 mb-6">
                  Thank you for reaching out. We&apos;ll respond within 24 hours.
                </p>
                <Button variant="outline" onClick={() => setSubmitStatus('idle')}>
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    placeholder="John"
                    error={errors.firstName?.message}
                    {...register('firstName')}
                    autoComplete="given-name"
                  />
                  <Input
                    label="Last Name"
                    placeholder="Doe"
                    error={errors.lastName?.message}
                    {...register('lastName')}
                    autoComplete="family-name"
                  />
                </div>

                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  error={errors.email?.message}
                  {...register('email')}
                  autoComplete="email"
                />

                <div>
                  <label className="block text-sm font-medium text-primary-900 mb-1.5">
                    Subject <span className="text-primary-500">*</span>
                  </label>
                  <select
                    {...register('subject')}
                    className="w-full px-4 py-2.5 rounded-lg border border-primary-200 bg-white text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <option value="">Select a topic</option>
                    {subjects.map(s => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                  {errors.subject && <p className="mt-1.5 text-sm text-red-500">{errors.subject.message}</p>}
                </div>

                <Textarea
                  label="Message"
                  placeholder="How can we help you? Please include your order number if applicable."
                  error={errors.message?.message}
                  {...register('message')}
                  rows={5}
                />

                <Button type="submit" fullWidth size="lg" loading={isSubmitting}>
                  Send Message
                  <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            )}
          </motion.div>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20"
        >
          <h2 className="font-display font-medium text-primary-900 text-display-sm lg:text-display-md text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.details
                key={faq.question}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group bg-white border border-primary-100 rounded-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <h3 className="font-medium text-primary-900 pr-8">{faq.question}</h3>
                  <svg className="w-5 h-5 text-primary-400 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-primary-600 leading-relaxed">
                  {faq.answer}
                </div>
              </motion.details>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  )
}