import { HeroSection } from '@/features/home/components/hero-section';
import { FeaturesSection } from '@/features/home/components/features-section';
import { CoursesSection } from '@/features/home/components/courses-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <CoursesSection />
    </>
  );
}
