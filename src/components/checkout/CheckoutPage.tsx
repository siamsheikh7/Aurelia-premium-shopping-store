'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ChevronRight, Check, CreditCard, Smartphone, Truck, Shield, RotateCcw, Lock } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { formatPrice } from '@/lib/utils/format'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { EmptyState } from '@/components/common/EmptyState'
import { useCartStore } from '@/lib/store/cart-store'
import type { CartItem } from '@/types/cart'
import { useForm, type FieldErrors, type UseFormRegister, type UseFormSetValue } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const checkoutSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  address1: z.string().min(1, 'Address is required'),
  address2: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State/Province is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  country: z.string().min(1, 'Country is required'),
  shippingMethod: z.string().min(1, 'Please select a shipping method'),
  paymentMethod: z.string().min(1, 'Please select a payment method'),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvc: z.string().optional(),
  cardName: z.string().optional(),
  sameAsBilling: z.boolean().optional(),
  billingFirstName: z.string().optional(),
  billingLastName: z.string().optional(),
  billingAddress1: z.string().optional(),
  billingAddress2: z.string().optional(),
  billingCity: z.string().optional(),
  billingState: z.string().optional(),
  billingPostalCode: z.string().optional(),
  billingCountry: z.string().optional(),
  saveInfo: z.boolean().optional(),
})

type CheckoutFormData = z.infer<typeof checkoutSchema>

const shippingMethods = [
  { id: 'standard', name: 'Standard Shipping', description: '3-5 business days', price: 15, freeThreshold: 500 },
  { id: 'express', name: 'Express Shipping', description: '1-2 business days', price: 25, freeThreshold: 1000 },
  { id: 'overnight', name: 'Overnight Shipping', description: 'Next business day', price: 50, freeThreshold: 2000 },
]

const paymentMethods = [
  { id: 'card', name: 'Credit / Debit Card', icon: CreditCard },
  { id: 'apple_pay', name: 'Apple Pay', icon: Smartphone },
  { id: 'paypal', name: 'PayPal', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.5 15.5c-2.5 0-4.5-2-4.5-4.5S8 8.5 10.5 8.5 15 10.5 15 13s-2 4.5-4.5 4.5zm3.5-6.5H9V10h5v1.5zm0-3H9V7h5v1.5z"/></svg> },
]

const countries = [
  'United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'France', 'Italy', 'Spain', 'Japan', 'Other'
]

const usStates = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
]

export function CheckoutPage() {
  const { items, subtotal, discount, couponCode, clearCart } = useCartStore()
  const [currentStep, setCurrentStep] = useState(1)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      country: 'United States',
      billingCountry: 'United States',
      sameAsBilling: true,
      shippingMethod: 'standard',
      paymentMethod: 'card',
    },
  })

  const watchedSameAsBilling = watch('sameAsBilling')
  const watchedShippingMethod = watch('shippingMethod')

  const shippingCost = shippingMethods.find(m => m.id === watchedShippingMethod)?.price || 0
  const isFreeShipping = subtotal >= (shippingMethods.find(m => m.id === watchedShippingMethod)?.freeThreshold || 500)
  const finalShipping = isFreeShipping ? 0 : shippingCost
  const finalTotal = subtotal - discount + finalShipping

  useEffect(() => {
    if (watchedSameAsBilling) {
      setValue('billingFirstName', watch('firstName'))
      setValue('billingLastName', watch('lastName'))
      setValue('billingAddress1', watch('address1'))
      setValue('billingAddress2', watch('address2'))
      setValue('billingCity', watch('city'))
      setValue('billingState', watch('state'))
      setValue('billingPostalCode', watch('postalCode'))
      setValue('billingCountry', watch('country'))
    }
  }, [watchedSameAsBilling, watch, setValue])

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const onSubmit = async () => {
    setIsProcessing(true)
    await new Promise(r => setTimeout(r, 2000))
    setIsProcessing(false)

    const newOrderNumber = `AUR-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`
    setOrderNumber(newOrderNumber)
    setShowConfirmation(true)

    // Clear cart after successful order
    await clearCart()
  }

  if (items.length === 0) {
    return (
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <EmptyState
            icon={
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            }
            title="Your cart is empty"
            description="Add items to your cart before proceeding to checkout."
            action={{
              label: 'Continue Shopping',
              onClick: () => window.location.href = '/products',
              variant: 'primary',
            }}
          />
        </div>
      </div>
    )
  }

  if (showConfirmation) {
    return (
      <div className="py-16 lg:py-24 min-h-[calc(100vh-200px)] flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-50 flex items-center justify-center">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-md mb-3">
              Order Confirmed!
            </h1>
            <p className="text-primary-600 text-lg mb-8">
              Thank you for your order. Your order number is <strong className="text-primary-900">{orderNumber}</strong>.
              A confirmation email has been sent to your email address.
            </p>
            <div className="bg-primary-50 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-primary-900 mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span className="text-primary-600">{item.product.name} × {item.quantity}</span>
                    <span className="font-medium text-primary-900">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="border-t border-primary-200 pt-2 flex justify-between font-semibold">
                  <span className="text-primary-900">Total</span>
                  <span className="text-primary-900">{formatPrice(finalTotal)}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => window.location.href = '/orders'}>
                View Order Details
              </Button>
              <Button variant="outline" size="lg" onClick={() => window.location.href = '/products'}>
                Continue Shopping
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="mb-8"
        >
          <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-sm lg:text-display-md mb-2">
            Checkout
          </h1>
          <p className="text-primary-600">
            Review your order and complete your purchase
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <div className="flex-1 min-w-0">
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <CheckoutProgress steps={['Contact', 'Shipping', 'Payment']} currentStep={currentStep} />

              <AnimatePresence mode="wait">
                {currentStep === 1 && (
                  <motion.div
                    key="contact"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <ContactInformationForm register={register} errors={errors}  />
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="shipping"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <ShippingAddressForm
                      register={register}
                      errors={errors}
                      setValue={setValue}
                      watchedSameAsBilling={watchedSameAsBilling}
                      countries={countries}
                      usStates={usStates}
                      shippingMethods={shippingMethods}
                      watchedShippingMethod={watchedShippingMethod}
                      subtotal={subtotal}
                    />
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <PaymentMethodForm
                      register={register}
                      errors={errors}
                      paymentMethods={paymentMethods}
                      watchedPaymentMethod={watch('paymentMethod')}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-between mt-8 pt-6 border-t border-primary-100">
                <Button type="button" variant="outline" onClick={handleBack} disabled={currentStep === 1}>
                  <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
                  Back
                </Button>
                <div className="flex gap-3">
                  {currentStep < 3 ? (
                    <Button type="button" onClick={handleNext}>
                      Continue
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button type="submit" size="lg" loading={isProcessing}>
                      Place Order
                      <Lock className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </form>
          </div>

          <div className="lg:w-80 flex-shrink-0">
            <OrderSummary
              items={items}
              subtotal={subtotal}
              discount={discount}
              couponCode={couponCode}
              shipping={finalShipping}
              total={finalTotal}
              isFreeShipping={isFreeShipping}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function CheckoutProgress({ steps, currentStep }: { steps: string[]; currentStep: number }) {
  return (
    <div className="mb-8" role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={steps.length}>
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isActive = stepNumber === currentStep
          const isCompleted = stepNumber < currentStep

          return (
            <div key={step} className="flex flex-col items-center flex-1 relative">
              {index < steps.length - 1 && (
                <div className="absolute top-5 left-1/2 w-full h-1 -translate-x-1/2 z-0" />
              )}
              <div className={cn(
                'relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm transition-all',
                isActive
                  ? 'bg-accent-500 text-white'
                  : isCompleted
                  ? 'bg-primary-900 text-white'
                  : 'bg-primary-100 text-primary-400'
              )}>
                {isCompleted ? <Check className="w-5 h-5" /> : stepNumber}
              </div>
              <span className={cn(
                'mt-2 text-sm font-medium',
                isActive ? 'text-primary-900' : 'text-primary-500'
              )}>
                {step}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ContactInformationForm({ register, errors }: { register: UseFormRegister<CheckoutFormData>; errors: FieldErrors<CheckoutFormData> }) {
  return (
    <div className="space-y-6">
      <h2 className="font-semibold text-primary-900">Contact Information</h2>

      <Input
        label="Email Address"
        type="email"
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register('email')}
        autoComplete="email"
      />

      <Input
        label="Phone Number (Optional)"
        type="tel"
        placeholder="+1 (555) 000-0000"
        {...register('phone')}
        autoComplete="tel"
      />
    </div>
  )
}

function ShippingAddressForm({
  register,
  errors,
  setValue,
  watchedSameAsBilling,
  countries,
  usStates,
  shippingMethods,
  watchedShippingMethod,
  subtotal,
}: {
  register: UseFormRegister<CheckoutFormData>
  errors: FieldErrors<CheckoutFormData>
  setValue: UseFormSetValue<CheckoutFormData>
  watchedSameAsBilling: boolean | undefined
  countries: string[]
  usStates: string[]
  shippingMethods: Array<{ id: string; name: string; description: string; price: number; freeThreshold: number }>
  watchedShippingMethod: string
  subtotal: number
}) {
  return (
    <div className="space-y-6">
      <h2 className="font-semibold text-primary-900">Shipping Address</h2>

      <div className="grid grid-cols-2 gap-4">
        <Input label="First Name" placeholder="John" error={errors.firstName?.message} {...register('firstName')} autoComplete="given-name" />
        <Input label="Last Name" placeholder="Doe" error={errors.lastName?.message} {...register('lastName')} autoComplete="family-name" />
      </div>

      <Input label="Address" placeholder="123 Main Street" error={errors.address1?.message} {...register('address1')} autoComplete="street-address" />
      <Input label="Apartment, Suite, etc. (Optional)" placeholder="Apt 4B" {...register('address2')} autoComplete="address-line2" />

      <div className="grid grid-cols-2 gap-4">
        <Input label="City" placeholder="New York" error={errors.city?.message} {...register('city')} autoComplete="address-level2" />
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-1.5">State / Province</label>
          <select
            {...register('state')}
            className="w-full px-4 py-2.5 rounded-lg border border-primary-200 bg-white text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            autoComplete="address-level1"
          >
            <option value="">Select state</option>
            {usStates.map(state => <option key={state} value={state}>{state}</option>)}
          </select>
          {errors.state && <p className="mt-1.5 text-sm text-red-500">{errors.state.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input label="Postal Code" placeholder="10001" error={errors.postalCode?.message} {...register('postalCode')} autoComplete="postal-code" />
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-1.5">Country</label>
          <select
            {...register('country')}
            className="w-full px-4 py-2.5 rounded-lg border border-primary-200 bg-white text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            autoComplete="country"
          >
            {countries.map(country => <option key={country} value={country}>{country}</option>)}
          </select>
        </div>
      </div>

      <div className="border-t border-primary-100 pt-6">
        <h3 className="font-semibold text-primary-900 mb-4">Shipping Method</h3>
        <div className="space-y-3">
          {shippingMethods.map(method => (
            <label
              key={method.id}
              className={cn(
                'flex items-center gap-4 p-4 rounded-xl border-2 transition-all cursor-pointer',
                watchedShippingMethod === method.id
                  ? 'border-accent-500 bg-accent-50'
                  : 'border-primary-200 hover:border-primary-300 hover:bg-primary-50'
              )}
            >
              <input
                type="radio"
                name="shippingMethod"
                value={method.id}
                checked={watchedShippingMethod === method.id}
                onChange={e => { setValue('shippingMethod', e.target.value); }}
                className="w-4 h-4 text-accent-600 focus:ring-accent-500"
              />
              <div className="flex-1">
                <p className="font-medium text-primary-900">{method.name}</p>
                <p className="text-sm text-primary-500">{method.description}</p>
              </div>
              <div className="text-right">
                {subtotal >= method.freeThreshold ? (
                  <span className="text-sm font-semibold text-green-600">Free</span>
                ) : (
                  <span className="text-sm font-semibold text-primary-900">{formatPrice(method.price)}</span>
                )}
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-primary-100 pt-6">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register('sameAsBilling')}
            className="w-4 h-4 rounded border-primary-300 text-accent-600 focus:ring-accent-500"
          />
          <span className="text-sm text-primary-600">Billing address same as shipping</span>
        </label>

        {!watchedSameAsBilling && (
          <div className="mt-6 space-y-4 border-t border-primary-100 pt-6">
            <h3 className="font-semibold text-primary-900">Billing Address</h3>

            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" placeholder="John" error={errors.billingFirstName?.message} {...register('billingFirstName')} autoComplete="billing given-name" />
              <Input label="Last Name" placeholder="Doe" error={errors.billingLastName?.message} {...register('billingLastName')} autoComplete="billing family-name" />
            </div>

            <Input label="Address" placeholder="123 Main Street" error={errors.billingAddress1?.message} {...register('billingAddress1')} autoComplete="billing street-address" />
            <Input label="Apartment, Suite, etc. (Optional)" placeholder="Apt 4B" {...register('billingAddress2')} autoComplete="billing address-line2" />

            <div className="grid grid-cols-2 gap-4">
              <Input label="City" placeholder="New York" error={errors.billingCity?.message} {...register('billingCity')} autoComplete="billing address-level2" />
              <div>
                <label className="block text-sm font-medium text-primary-900 mb-1.5">State / Province</label>
                <select
                  {...register('billingState')}
                  className="w-full px-4 py-2.5 rounded-lg border border-primary-200 bg-white text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  autoComplete="billing address-level1"
                >
                  <option value="">Select state</option>
                  {usStates.map(state => <option key={state} value={state}>{state}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input label="Postal Code" placeholder="10001" error={errors.billingPostalCode?.message} {...register('billingPostalCode')} autoComplete="billing postal-code" />
              <div>
                <label className="block text-sm font-medium text-primary-900 mb-1.5">Country</label>
                <select
                  {...register('billingCountry')}
                  className="w-full px-4 py-2.5 rounded-lg border border-primary-200 bg-white text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  autoComplete="billing country"
                >
                  {countries.map(country => <option key={country} value={country}>{country}</option>)}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="saveInfo"
          {...register('saveInfo')}
          className="w-4 h-4 rounded border-primary-300 text-accent-600 focus:ring-accent-500"
        />
        <label htmlFor="saveInfo" className="text-sm text-primary-600">
          Save this information for next time
        </label>
      </div>
    </div>
  )
}

function PaymentMethodForm({
  register,
  errors,
  paymentMethods,
  watchedPaymentMethod,
}: {
  register: UseFormRegister<CheckoutFormData>
  errors: FieldErrors<CheckoutFormData>
  paymentMethods: Array<{ id: string; name: string; icon: React.ElementType | React.ReactNode }>
  watchedPaymentMethod: string
}) {
  return (
    <div className="space-y-6">
      <h2 className="font-semibold text-primary-900">Payment Method</h2>

      <div className="space-y-3">
        {paymentMethods.map(method => (
          <label
            key={method.id}
            className={cn(
              'flex items-center gap-4 p-4 rounded-xl border-2 transition-all cursor-pointer',
              watchedPaymentMethod === method.id
                ? 'border-accent-500 bg-accent-50'
                : 'border-primary-200 hover:border-primary-300 hover:bg-primary-50'
            )}
          >
            <input
              type="radio"
              name="paymentMethod"
              value={method.id}
              checked={watchedPaymentMethod === method.id}
              onChange={() => { /* handled by react-hook-form */ }}
              className="w-4 h-4 text-accent-600 focus:ring-accent-500"
            />
            {typeof method.icon === 'function' ? (
              (() => {
                const Icon = method.icon
                return <Icon className="w-6 h-6 text-primary-600 flex-shrink-0" />
              })()
            ) : (
              <span className="w-6 h-6 text-primary-600 flex-shrink-0">{method.icon}</span>
            )}
            <span className="font-medium text-primary-900">{method.name}</span>
          </label>
        ))}
      </div>

      {watchedPaymentMethod === 'card' && (
        <div className="space-y-4 border-t border-primary-100 pt-6">
          <h3 className="font-semibold text-primary-900">Card Details</h3>
          <Input
            label="Card Number"
            type="text"
            placeholder="4242 4242 4242 4242"
            error={errors.cardNumber?.message}
            {...register('cardNumber')}
            autoComplete="cc-number"
            maxLength={19}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Expiry Date"
              type="text"
              placeholder="MM/YY"
              error={errors.cardExpiry?.message}
              {...register('cardExpiry')}
              autoComplete="cc-exp"
              maxLength={5}
            />
            <Input
              label="CVC"
              type="text"
              placeholder="123"
              error={errors.cardCvc?.message}
              {...register('cardCvc')}
              autoComplete="cc-csc"
              maxLength={4}
            />
          </div>
          <Input
            label="Name on Card"
            type="text"
            placeholder="John Doe"
            error={errors.cardName?.message}
            {...register('cardName')}
            autoComplete="cc-name"
          />
        </div>
      )}

      <div className="bg-primary-50 rounded-xl p-4">
        <p className="text-sm text-primary-600 flex items-center gap-2">
          <Lock className="w-4 h-4 flex-shrink-0" />
          Your payment information is encrypted and secure. We don&apos;t store your full card details.
        </p>
      </div>
    </div>
  )
}

function OrderSummary({
  items,
  subtotal,
  discount,
  couponCode,
  shipping,
  total,
  isFreeShipping,
}: {
  items: CartItem[]
  subtotal: number
  discount: number
  couponCode?: string
  shipping: number
  total: number
  isFreeShipping: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="sticky top-24 bg-white rounded-2xl border border-primary-100 p-6"
    >
      <h2 className="font-semibold text-primary-900 mb-6">Order Summary</h2>

      <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
        {items.map(item => (
          <div key={item.id} className="flex gap-3">
            <div className="relative w-16 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-primary-100">
              <Image
                src={item.product.images[0]?.url}
                alt={item.product.name}
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-primary-900 truncate">{item.product.name}</p>
              <p className="text-xs text-primary-500">Qty: {item.quantity}</p>
            </div>
            <span className="text-sm font-semibold text-primary-900 self-center">
              {formatPrice(item.product.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-primary-100 pt-4 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-primary-600">Subtotal</span>
          <span className="font-medium text-primary-900">{formatPrice(subtotal)}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-sm text-accent-600">
            <span>Discount{couponCode ? ` (${couponCode})` : ''}</span>
            <span className="font-medium">-{formatPrice(discount)}</span>
          </div>
        )}

        <div className="flex justify-between text-sm">
          <span className="text-primary-600">Shipping</span>
          <span className="font-medium text-primary-900">
            {isFreeShipping ? 'Free' : formatPrice(shipping)}
          </span>
        </div>

        <div className="border-t border-primary-100 pt-3 flex justify-between text-lg font-semibold">
          <span className="text-primary-900">Total</span>
          <span className="text-primary-900">{formatPrice(total)}</span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-primary-100 space-y-2 text-xs text-primary-500">
        <p className="flex items-center gap-2"><Truck className="w-3 h-3" /> {isFreeShipping ? 'Free' : 'Standard'} shipping</p>
        <p className="flex items-center gap-2"><RotateCcw className="w-3 h-3" /> 30-day free returns</p>
        <p className="flex items-center gap-2"><Shield className="w-3 h-3" /> 2-year warranty</p>
        <p className="flex items-center gap-2"><Lock className="w-3 h-3" /> Secure checkout</p>
      </div>
    </motion.div>
  )
}

import { AnimatePresence } from 'framer-motion'