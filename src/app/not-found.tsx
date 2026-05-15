import Link from 'next/link';
import { ROUTES } from '@/config/constants';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-black text-primary-main">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-text-primary">
        Halaman Tidak Ditemukan
      </h2>
      <p className="mt-2 max-w-md text-text-secondary">
        Maaf, halaman yang kamu cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href={ROUTES.HOME}
        className="mt-8 inline-flex items-center justify-center rounded-full bg-primary-main px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
