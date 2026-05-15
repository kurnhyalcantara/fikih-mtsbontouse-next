import type { Metadata } from 'next';
import { InstructorDashboardPage } from '@/features/instructor/components/instructor-dashboard-page';

export const metadata: Metadata = {
  title: 'Dashboard Instruktur',
};

export default function InstructorPage() {
  return <InstructorDashboardPage />;
}
