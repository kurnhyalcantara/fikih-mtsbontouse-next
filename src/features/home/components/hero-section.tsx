'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/auth-store';
import { ROUTES } from '@/config/constants';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const { isAuthenticated } = useAuthStore();

  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-black text-primary-main md:text-5xl lg:text-6xl">
              Gapai Mimpimu
            </h1>
            <h2 className="mt-1 text-4xl font-black text-text-primary md:text-5xl lg:text-6xl">
              Belajar Dimanapun
            </h2>
            <p className="mt-4 max-w-lg text-text-secondary">
              Modul Pembelajaran Fikih Berbasis{' '}
              <em>Progressive Web Apps</em> untuk siswa MTs As&apos;adiyah
              No. 2 Bontouse
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg">Install Aplikasi</Button>
              {!isAuthenticated && (
                <Link href={ROUTES.LOGIN}>
                  <Button variant="outline" size="lg" className="md:hidden">
                    Login
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <Image
              src="https://i.ibb.co.com/QPZ8m1t/Group-7501.png"
              alt="Ilustrasi Pembelajaran"
              width={500}
              height={400}
              className="w-[90%] md:w-full"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
