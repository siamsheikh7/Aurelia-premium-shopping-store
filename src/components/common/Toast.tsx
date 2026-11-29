'use client'

import { Toaster as SonnerToaster, toast } from 'sonner'

export const Toaster = () => (
  <SonnerToaster
    position="bottom-right"
    theme="light"
    className="toaster-group"
    toastOptions={{
      classNames: {
        toast: 'rounded-xl border border-primary-200 bg-white px-4 py-3 shadow-xl',
        description: 'text-primary-600 text-sm',
        actionButton: 'bg-primary-900 text-white hover:bg-primary-800',
        cancelButton: 'bg-primary-100 text-primary-900 hover:bg-primary-200',
        closeButton: 'text-primary-400 hover:text-primary-600',
      },
    }}
  />
)

type ToastType = 'success' | 'error' | 'info' | 'warning' | 'loading' | 'promise'

interface CustomToastOptions {
  type?: ToastType
  duration?: number
  description?: string
}

export const showToast = (message: string, options: CustomToastOptions = {}) => {
  const { type = 'success', ...rest } = options

  switch (type) {
    case 'success':
      return toast.success(message, rest)
    case 'error':
      return toast.error(message, rest)
    case 'info':
      return toast.info(message, rest)
    case 'warning':
      return toast.warning(message, rest)
    case 'loading':
      return toast.loading(message, rest)
    case 'promise':
      return toast(message, rest)
    default:
      return toast(message, rest)
  }
}

export const dismissToast = (id?: string | number) => {
  if (id) toast.dismiss(id)
  else toast.dismiss()
}