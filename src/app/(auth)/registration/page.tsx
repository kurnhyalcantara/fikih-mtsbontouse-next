import type { Metadata } from 'next';
import { RegistrationForm } from '@/features/auth/components/registration-form';

export const metadata: Metadata = {
  title: 'Daftar',
};

export default function RegistrationPage() {
  return <RegistrationForm />;
}
