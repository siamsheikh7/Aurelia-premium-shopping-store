import { Metadata } from 'next'
import { ProfilePage } from '@/components/profile/ProfilePage'

export const metadata: Metadata = {
  title: 'My Profile',
  description: 'Manage your account settings and preferences.',
}

export default function ProfilePageWrapper() {
  return <ProfilePage />
}