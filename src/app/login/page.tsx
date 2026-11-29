import { Metadata } from 'next'
import { LoginPage } from '@/components/auth/LoginPage'

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your AURELIA account.',
}

export default function LoginPageWrapper() {
  return <LoginPage />
}