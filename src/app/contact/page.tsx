import { Metadata } from 'next'
import { ContactPage } from '@/components/pages/ContactPage'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the AURELIA team. We\'re here to help.',
}

export default function ContactPageWrapper() {
  return <ContactPage />
}