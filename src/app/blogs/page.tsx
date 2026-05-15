import type { Metadata } from 'next';
import { BlogsPage } from '@/features/blogs/components/blogs-page';

export const metadata: Metadata = {
  title: 'Blog',
};

export default function AllBlogsPage() {
  return <BlogsPage />;
}
