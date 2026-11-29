'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Eye, EyeOff, Facebook, Apple, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { showToast } from '@/components/common/Toast'

const registerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  agreeToTerms: z.boolean().refine(val => val === true, 'You must agree to the terms and conditions'),
  marketingOptIn: z.boolean().optional(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

type RegisterFormData = z.infer<typeof registerSchema>

function calculatePasswordStrength(password: string): { score: number; label: string; color: string } {
  let score = 0
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[A-Z]/.test(password)) score++
  if (/[a-z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++

  if (score <= 2) return { score, label: 'Weak', color: 'bg-red-500' }
  if (score <= 4) return { score, label: 'Fair', color: 'bg-amber-500' }
  if (score <= 5) return { score, label: 'Good', color: 'bg-green-500' }
  return { score, label: 'Strong', color: 'bg-green-600' }
}

export function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [password, setPassword] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: {
      marketingOptIn: true,
    },
    resolver: zodResolver(registerSchema),
  })

  const watchedPassword = watch('password', '')
  const strength = calculatePasswordStrength(watchedPassword)

  const onSubmit = async () => {
    setIsLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setIsLoading(false)
    showToast('Account created successfully! Welcome to AURELIA.', { type: 'success' })
    window.location.href = '/'
  }

  const handleSocialLogin = (provider: string) => {
    showToast(`${provider} registration would be implemented here`, { type: 'info' })
  }

  return (
    <div className="py-16 lg:py-24 min-h-[calc(100vh-200px)] flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-md mx-auto"
        >
          <div className="text-center mb-10">
            <Link href="/" className="inline-block mb-8" aria-label="AURELIA Home">
              <span className="text-3xl font-display font-medium tracking-tight text-primary-900">AURELIA</span>
            </Link>
            <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-sm mb-3">
              Create Your Account
            </h1>
            <p className="text-primary-600">
              Join us for exclusive access to new collections and private sales
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <button
              type="button"
              onClick={() => handleSocialLogin('Google')}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg border border-primary-200 bg-white text-primary-900 font-medium hover:bg-primary-50 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin('Apple')}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg border border-primary-200 bg-white text-primary-900 font-medium hover:bg-primary-50 transition-colors"
            >
              <Apple className="w-5 h-5" />
              Continue with Apple
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin('Facebook')}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg border border-primary-200 bg-white text-primary-900 font-medium hover:bg-primary-50 transition-colors"
            >
              <Facebook className="w-5 h-5" />
              Continue with Facebook
            </button>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-primary-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-primary-400">Or continue with email</span>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="First Name"
                type="text"
                placeholder="John"
                error={errors.firstName?.message}
                {...register('firstName')}
                autoComplete="given-name"
              />
              <Input
                label="Last Name"
                type="text"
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

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                error={errors.password?.message}
                {...register('password')}
                autoComplete="new-password"
                onChange={e => {
                  setPassword(e.target.value)
                  register('password').onChange(e)
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-[38px] text-primary-400 hover:text-primary-600 transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {password && (
              <div className="space-y-2">
                <div className="h-2 bg-primary-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(strength.score / 6) * 100}%` }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="h-full rounded-full transition-all"
                    style={{ backgroundColor: strength.color }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className={cn('font-medium', strength.color.replace('bg-', 'text-'))}>
                    Password strength: {strength.label}
                  </span>
                  <span className="text-primary-400">
                    {password.length}/8 min characters
                  </span>
                </div>
              </div>
            )}

            <div className="relative">
              <Input
                label="Confirm Password"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="••••••••"
                error={errors.confirmPassword?.message}
                {...register('confirmPassword')}
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-[38px] text-primary-400 hover:text-primary-600 transition-colors"
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="agreeToTerms"
                className="mt-1 w-4 h-4 rounded border-primary-300 text-accent-600 focus:ring-accent-500"
                {...register('agreeToTerms')}
              />
              <label htmlFor="agreeToTerms" className="text-sm text-primary-600 leading-relaxed">
                I agree to the <Link href="/terms" className="text-accent-600 hover:text-accent-700 underline">Terms of Service</Link> and <Link href="/privacy" className="text-accent-600 hover:text-accent-700 underline">Privacy Policy</Link>
                <span className="text-primary-500">*</span>
              </label>
            </div>

            {errors.agreeToTerms && (
              <p className="text-sm text-red-500 flex items-center gap-1" role="alert">
                <AlertCircle className="w-4 h-4" />
                {errors.agreeToTerms.message}
              </p>
            )}

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="marketingOptIn"
                className="w-4 h-4 rounded border-primary-300 text-accent-600 focus:ring-accent-500"
                {...register('marketingOptIn')}
              />
              <label htmlFor="marketingOptIn" className="text-sm text-primary-600">
                Subscribe to newsletter for exclusive offers and style inspiration
              </label>
            </div>

            <Button type="submit" fullWidth size="lg" loading={isLoading} className="mt-2">
              Create Account
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-primary-600">
            Already have an account?{' '}
            <Link href="/login" className="text-accent-600 hover:text-accent-700 font-medium underline-offset-2 hover:underline">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}