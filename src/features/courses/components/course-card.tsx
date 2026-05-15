import Image from 'next/image';
import { Clock, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CourseExtended {
  _id: string;
  title: string;
  description?: string;
  image?: string;
  banner?: { url: string };
  category?: string[] | { _id: string; name: string };
  instructor?: { name: string; img?: string };
  alokasiWaktu?: number;
  jumlahPertemuan?: number;
  comments?: { rating: number }[];
  kelas?: string;
}

interface CourseCardProps {
  course: CourseExtended;
  className?: string;
}

const PLACEHOLDER_IMAGE =
  'https://www.pulsecarshalton.co.uk/wp-content/uploads/2016/08/jk-placeholder-image.jpg';

function calculateRating(comments?: { rating: number }[]): number {
  if (!comments || comments.length === 0) return 0;
  const total = comments.reduce((acc, c) => acc + c.rating, 0);
  return Number((total / comments.length).toFixed(1));
}

export function CourseCard({ course, className }: CourseCardProps) {
  const rating = calculateRating(course.comments);
  const imageUrl = course.banner?.url || course.image || PLACEHOLDER_IMAGE;

  return (
    <div
      className={cn(
        'group overflow-hidden rounded-xl border border-border bg-white transition-all hover:shadow-lg hover:-translate-y-0.5',
        className
      )}
    >
      {/* Image */}
      <div className="relative h-36 w-full overflow-hidden bg-gray-100">
        <Image
          src={imageUrl}
          alt={course.title || 'Course Banner'}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Tags */}
        {course.category && Array.isArray(course.category) && (
          <div className="mb-2 flex flex-wrap gap-1">
            {(course.category as string[]).map((tag, i) => (
              <span
                key={i}
                className="rounded-full bg-primary-main/10 px-2.5 py-0.5 text-xs font-semibold text-primary-main"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h3 className="line-clamp-2 text-base font-bold text-text-primary">
          {course.title}
        </h3>

        {/* Instructor */}
        {course.instructor && (
          <div className="mt-2 flex items-center gap-1.5">
            <div className="h-4 w-4 rounded-full bg-primary-main/20" />
            <span className="text-xs text-text-secondary">
              {course.instructor.name}
            </span>
          </div>
        )}

        {/* Divider */}
        <hr className="my-3 border-border" />

        {/* Footer info */}
        <div className="flex items-center justify-between">
          {course.alokasiWaktu && (
            <div className="flex items-center gap-1">
              <Clock size={12} className="text-text-disabled" />
              <span className="text-xs font-bold text-text-secondary">
                4 x {course.alokasiWaktu} Min ({course.jumlahPertemuan} Pertemuan)
              </span>
            </div>
          )}
          <div className="flex items-center gap-0.5">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-bold text-text-secondary">
              {rating > 0 ? rating : '0'}+
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
