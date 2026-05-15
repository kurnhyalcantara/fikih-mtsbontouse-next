import type { Metadata } from 'next';
import { CorridorPage } from '@/features/dashboard/components/corridor-page';

export const metadata: Metadata = {
  title: 'Ruang Kelas',
};

interface Props {
  params: Promise<{ courseId: string }>;
}

export default async function CorridorClassPage({ params }: Props) {
  const { courseId } = await params;
  return <CorridorPage courseId={courseId} />;
}
