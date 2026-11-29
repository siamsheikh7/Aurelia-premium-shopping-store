import { Metadata } from 'next'
import { RegisterPage } from '@/components/auth/RegisterPage'

export const metadata: Metadata = {
  title: 'Create Account',
  description: 'Create your AURELIA account to start shopping.',
}

export default function RegisterPageWrapper() {
  return <RegisterPage />
}