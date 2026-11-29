'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { User, Mail, Lock, Shield, Bell, Trash2, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { ConfirmModal } from '@/components/common/Modal'
import { showToast } from '@/components/common/Toast'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const profileSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
})

const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

type ProfileFormData = z.infer<typeof profileSchema>
type PasswordFormData = z.infer<typeof passwordSchema>

const mockUser = {
  id: 'user-1',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phone: '+1 (555) 123-4567',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
  createdAt: '2024-01-15T10:00:00Z',
  preferences: {
    newsletter: true,
    smsNotifications: false,
    emailNotifications: true,
    marketingEmails: true,
    currency: 'USD',
    language: 'en',
  },
}

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'preferences' | 'addresses' | 'payment'>('profile')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  const { register: registerProfile, handleSubmit: handleSubmitProfile, formState: { errors: profileErrors } } = useForm<ProfileFormData>({
    defaultValues: mockUser,
    resolver: zodResolver(profileSchema),
  })

  const { register: registerPassword, handleSubmit: handleSubmitPassword, formState: { errors: passwordErrors }, reset: resetPassword } = useForm<PasswordFormData>({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
    resolver: zodResolver(passwordSchema),
  })

  const onSubmitProfile = async () => {
    await new Promise(r => setTimeout(r, 1000))
    showToast('Profile updated successfully', { type: 'success' })
  }

  const onSubmitPassword = async () => {
    await new Promise(r => setTimeout(r, 1000))
    showToast('Password updated successfully', { type: 'success' })
    resetPassword()
  }

  const handleDeleteAccount = async () => {
    await new Promise(r => setTimeout(r, 1000))
    showToast('Account deleted', { type: 'info' })
    setShowDeleteConfirm(false)
    window.location.href = '/'
  }

  const handleLogout = () => {
    showToast('Signed out successfully', { type: 'success' })
    setShowLogoutConfirm(false)
    window.location.href = '/login'
  }

  const tabs = [
    { value: 'profile', label: 'Profile', icon: User },
    { value: 'security', label: 'Security', icon: Shield },
    { value: 'preferences', label: 'Preferences', icon: Bell },
    { value: 'addresses', label: 'Addresses', icon: Mail },
    { value: 'payment', label: 'Payment', icon: Lock },
  ]

  return (
    <>
      <div className="py-8 lg:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="mb-8"
          >
            <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-sm lg:text-display-md mb-2">
              My Profile
            </h1>
            <p className="text-primary-600">
              Manage your account settings and preferences
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="lg:col-span-1"
            >
              <div className="bg-white rounded-2xl border border-primary-100 p-6 sticky top-24">
                <div className="text-center mb-6">
                  <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-primary-100">
                    <img
                      src={mockUser.avatar}
                      alt={mockUser.firstName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h2 className="font-semibold text-primary-900">{mockUser.firstName} {mockUser.lastName}</h2>
                  <p className="text-sm text-primary-500">{mockUser.email}</p>
                  <p className="text-xs text-primary-400 mt-1">Member since {new Date(mockUser.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                </div>

                <nav className="space-y-1" role="navigation" aria-label="Profile sections">
                  {tabs.map(tab => (
                    <button
                      key={tab.value}
                      onClick={() => setActiveTab(tab.value as typeof activeTab)}
                      className={cn(
                        'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all',
                        activeTab === tab.value
                          ? 'bg-accent-50 text-accent-700'
                          : 'text-primary-600 hover:bg-primary-50 hover:text-primary-900'
                      )}
                      aria-current={activeTab === tab.value ? 'page' : undefined}
                    >
                      <tab.icon className={cn('w-5 h-5', activeTab === tab.value ? 'text-accent-600' : 'text-primary-400')} />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  ))}
                </nav>

                <div className="mt-6 pt-6 border-t border-primary-100 space-y-2">
                  <Button variant="outline" fullWidth onClick={() => setShowLogoutConfirm(true)}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                  <Button variant="ghost" fullWidth className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => setShowDeleteConfirm(true)}>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Account
                  </Button>
                </div>
              </div>
            </motion.aside>

            <motion.main
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="lg:col-span-3"
            >
              <AnimatePresence mode="wait">
                {activeTab === 'profile' && (
                  <ProfileTab key="profile" onSubmit={handleSubmitProfile(onSubmitProfile)} register={registerProfile} errors={profileErrors} />
                )}
                {activeTab === 'security' && (
                  <SecurityTab key="security" onSubmit={handleSubmitPassword(onSubmitPassword)} register={registerPassword} errors={passwordErrors} />
                )}
                {activeTab === 'preferences' && (
                  <PreferencesTab key="preferences" />
                )}
                {activeTab === 'addresses' && (
                  <AddressesTab key="addresses" />
                )}
                {activeTab === 'payment' && (
                  <PaymentTab key="payment" />
                )}
              </AnimatePresence>
            </motion.main>
          </div>
        </div>
      </div>

    <ConfirmModal
      isOpen={showDeleteConfirm}
      onClose={() => setShowDeleteConfirm(false)}
      onConfirm={handleDeleteAccount}
      title="Delete Account"
      message="This action cannot be undone. All your data, order history, and preferences will be permanently deleted."
      confirmText="Delete Account"
      cancelText="Cancel"
      variant="danger"
    />

    <ConfirmModal
      isOpen={showLogoutConfirm}
      onClose={() => setShowLogoutConfirm(false)}
      onConfirm={handleLogout}
      title="Sign Out"
      message="Are you sure you want to sign out of your account?"
      confirmText="Sign Out"
      cancelText="Cancel"
      variant="primary"
    />
  </>
  )
}

function ProfileTab({
  onSubmit,
  register,
  errors,
}: {
  onSubmit: React.FormEventHandler<HTMLFormElement>
  register: ReturnType<typeof useForm<ProfileFormData>>['register']
  errors: ReturnType<typeof useForm<ProfileFormData>>['formState']['errors']
}) {
  return (
    <form onSubmit={onSubmit} className="bg-white rounded-2xl border border-primary-100 p-6 lg:p-8 space-y-6" noValidate>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-medium text-primary-900 text-xl">Profile Information</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input label="First Name" error={errors.firstName?.message} {...register('firstName')} autoComplete="given-name" />
        <Input label="Last Name" error={errors.lastName?.message} {...register('lastName')} autoComplete="family-name" />
      </div>

      <Input label="Email Address" type="email" error={errors.email?.message} {...register('email')} autoComplete="email" />

      <Input label="Phone Number (Optional)" type="tel" placeholder="+1 (555) 000-0000" {...register('phone')} autoComplete="tel" />

      <div className="pt-4 border-t border-primary-100">
        <Button type="submit" size="lg">Save Changes</Button>
      </div>
    </form>
  )
}

function SecurityTab({
  onSubmit,
  register,
  errors,
}: {
  onSubmit: React.FormEventHandler<HTMLFormElement>
  register: ReturnType<typeof useForm<PasswordFormData>>['register']
  errors: ReturnType<typeof useForm<PasswordFormData>>['formState']['errors']
}) {
  return (
    <div className="space-y-8">
      <form onSubmit={onSubmit} className="bg-white rounded-2xl border border-primary-100 p-6 lg:p-8 space-y-6" noValidate>
        <h2 className="font-display font-medium text-primary-900 text-xl">Change Password</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input label="Current Password" type="password" error={errors.currentPassword?.message} {...register('currentPassword')} autoComplete="current-password" />
        </div>

        <Input label="New Password" type="password" error={errors.newPassword?.message} {...register('newPassword')} autoComplete="new-password" />
        <Input label="Confirm New Password" type="password" error={errors.confirmPassword?.message} {...register('confirmPassword')} autoComplete="new-password" />

        <div className="pt-4 border-t border-primary-100">
          <Button type="submit" size="lg">Update Password</Button>
        </div>
      </form>

      <div className="bg-white rounded-2xl border border-primary-100 p-6 lg:p-8">
        <h2 className="font-display font-medium text-primary-900 text-xl mb-6">Two-Factor Authentication</h2>
        <p className="text-primary-600 mb-6">Add an extra layer of security to your account.</p>
        <Button variant="outline" size="lg">
          <Shield className="w-4 h-4 mr-2" />
          Enable 2FA
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-primary-100 p-6 lg:p-8">
        <h2 className="font-display font-medium text-primary-900 text-xl mb-6">Active Sessions</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-primary-50 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-accent-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
              </div>
              <div>
                <p className="font-medium text-primary-900">Current Session</p>
                <p className="text-sm text-primary-500">Chrome on macOS • New York, NY</p>
              </div>
            </div>
            <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">Active Now</span>
          </div>
          <div className="flex items-center justify-between p-4 border border-primary-100 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
              </div>
              <div>
                <p className="font-medium text-primary-900">Chrome on iOS</p>
                <p className="text-sm text-primary-500">Last active 2 days ago • San Francisco, CA</p>
              </div>
            </div>
            <Button variant="ghost" size="sm">Revoke</Button>
          </div>
        </div>
        <Button variant="ghost" className="mt-4 w-full">Revoke All Other Sessions</Button>
      </div>
    </div>
  )
}

function PreferencesTab() {
  const [preferences, setPreferences] = useState({
    newsletter: true,
    smsNotifications: false,
    emailNotifications: true,
    marketingEmails: true,
    currency: 'USD',
    language: 'en',
  })

  const handleChange = (key: string, value: boolean | string) => {
    setPreferences(prev => ({ ...prev, [key]: value }))
    showToast('Preferences saved', { type: 'success' })
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl border border-primary-100 p-6 lg:p-8">
        <h2 className="font-display font-medium text-primary-900 text-xl mb-6">Email Preferences</h2>
        <div className="space-y-4">
          {[
            { key: 'newsletter', label: 'Newsletter', description: 'New collections, exclusive offers, and style inspiration' },
            { key: 'emailNotifications', label: 'Order Updates', description: 'Shipping confirmations, delivery notifications, and order status' },
            { key: 'marketingEmails', label: 'Marketing Emails', description: 'Personalized recommendations and special promotions' },
            { key: 'smsNotifications', label: 'SMS Notifications', description: 'Order updates and flash sale alerts via text message' },
          ].map(pref => (
            <label key={pref.key} className="flex items-center justify-between p-4 bg-primary-50 rounded-xl cursor-pointer">
              <div className="flex-1">
                <p className="font-medium text-primary-900">{pref.label}</p>
                <p className="text-sm text-primary-500">{pref.description}</p>
              </div>
              <input
                type="checkbox"
                checked={typeof preferences[pref.key as keyof typeof preferences] === 'boolean'
                  ? preferences[pref.key as keyof typeof preferences] as boolean
                  : false}
                onChange={e => handleChange(pref.key, e.target.checked)}
                className="w-5 h-5 rounded border-primary-300 text-accent-600 focus:ring-accent-500"
              />
            </label>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-primary-100 p-6 lg:p-8">
        <h2 className="font-display font-medium text-primary-900 text-xl mb-6">Regional Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-primary-900 mb-1.5">Currency</label>
            <select
              value={preferences.currency}
              onChange={e => handleChange('currency', e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-primary-200 bg-white text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="JPY">JPY (¥)</option>
              <option value="CAD">CAD ($)</option>
              <option value="AUD">AUD ($)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-primary-900 mb-1.5">Language</label>
            <select
              value={preferences.language}
              onChange={e => handleChange('language', e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-primary-200 bg-white text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="es">Español</option>
              <option value="de">Deutsch</option>
              <option value="it">Italiano</option>
              <option value="ja">日本語</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}

function AddressesTab() {
  const [addresses] = useState([
    { id: 'addr-1', type: 'shipping', firstName: 'John', lastName: 'Doe', address1: '123 Main St', city: 'New York', state: 'NY', postalCode: '10001', country: 'United States', isDefault: true },
    { id: 'addr-2', type: 'billing', firstName: 'John', lastName: 'Doe', address1: '123 Main St', city: 'New York', state: 'NY', postalCode: '10001', country: 'United States', isDefault: true },
  ])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-medium text-primary-900 text-xl">Saved Addresses</h2>
        <Button size="sm">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
          Add Address
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses.map(address => (
          <div key={address.id} className="bg-white rounded-2xl border border-primary-100 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className={cn('px-2 py-1 rounded-full text-xs font-medium', address.isDefault ? 'bg-green-100 text-green-700' : 'bg-primary-100 text-primary-700')}>
                  {address.isDefault ? 'Default' : address.type.charAt(0).toUpperCase() + address.type.slice(1)}
                </span>
              </div>
            </div>
            <address className="not-italic text-primary-600 leading-relaxed mb-4">
              {address.firstName} {address.lastName}<br />
              {address.address1}<br />
              {address.city}, {address.state} {address.postalCode}<br />
              {address.country}
            </address>
            <div className="flex gap-3">
              <Button variant="outline" size="sm">Edit</Button>
              <Button variant="ghost" size="sm">Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PaymentTab() {
  const [paymentMethods] = useState([
    { id: 'pm-1', type: 'credit_card', brand: 'Visa', last4: '4242', expiryMonth: 12, expiryYear: 2026, isDefault: true },
    { id: 'pm-2', type: 'credit_card', brand: 'Mastercard', last4: '5555', expiryMonth: 8, expiryYear: 2025, isDefault: false },
  ])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-medium text-primary-900 text-xl">Payment Methods</h2>
        <Button size="sm">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
          Add Payment Method
        </Button>
      </div>

      <div className="space-y-4">
        {paymentMethods.map(method => (
          <div key={method.id} className="bg-white rounded-2xl border border-primary-100 p-6 flex items-center gap-4">
            <div className="w-16 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
              <svg className="w-8 h-6" fill="currentColor" viewBox="0 0 24 24">
                {method.brand === 'Visa' && <path d="M21.51 1.32L21.32 1.5 14.23 7.54V2.94a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V10.61l6.83 6.11.19.17a.83.83 0 0 0 1.19-.24l.72-1.41a.83.83 0 0 0-.24-1.19l-.17-.19-6.83-6.11V5.58a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V9.85l7.52-6.73.19-.17a.83.83 0 0 0-.25-1.18l-1.41-.72a.83.83 0 0 0-1.18.25zm-1.19 8.59-5.48 4.9-5.48-4.9V3.92l5.48-4.9 5.48 4.9v5.99z"/>}
                {method.brand === 'Mastercard' && <path d="M21.51 1.32L21.32 1.5 14.23 7.54V2.94a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V10.61l6.83 6.11.19.17a.83.83 0 0 0 1.19-.24l.72-1.41a.83.83 0 0 0-.24-1.19l-.17-.19-6.83-6.11V5.58a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V9.85l7.52-6.73.19-.17a.83.83 0 0 0-.25-1.18l-1.41-.72a.83.83 0 0 0-1.18.25zm-1.19 8.59-5.48 4.9-5.48-4.9V3.92l5.48-4.9 5.48 4.9v5.99z"/>}
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-medium text-primary-900">{method.brand} ending in {method.last4}</p>
              <p className="text-sm text-primary-500">Expires {method.expiryMonth.toString().padStart(2, '0')}/{method.expiryYear.toString().slice(-2)}</p>
            </div>
            {method.isDefault && (
              <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">Default</span>
            )}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">Edit</Button>
              <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">Remove</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
