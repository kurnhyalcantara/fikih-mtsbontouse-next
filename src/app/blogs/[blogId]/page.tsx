import type { Metadata } from 'next';
import { BlogDetailPage } from '@/features/blogs/components/blog-detail-page';

export const metadata: Metadata = {
  title: 'Detail Blog',
};

interface Props {
  params: Promise<{ blogId: string }>;
}

export default async function BlogDetailsPage({ params }: Props) {
  const { blogId } = await params;
  return <BlogDetailPage blogId={blogId} />;
}
