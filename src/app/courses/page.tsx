import type { Metadata } from 'next';
import { CoursesPage } from '@/features/courses/components/courses-page';

export const metadata: Metadata = {
  title: 'Semua Materi',
};

export default function AllCoursesPage() {
  return <CoursesPage />;
}
