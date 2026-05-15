import type { Metadata } from 'next';
import { CourseDetailsPage } from '@/features/courses/components/course-details-page';

interface Props {
  params: Promise<{ courseId: string }>;
}

export const metadata: Metadata = {
  title: 'Detail Materi',
};

export default async function CourseDetailPage({ params }: Props) {
  const { courseId } = await params;
  return <CourseDetailsPage courseId={courseId} />;
}
