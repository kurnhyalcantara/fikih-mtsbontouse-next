import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-black text-primary-main">
              Fikih MTs Bontouse
            </h3>
            <p className="mt-3 text-sm text-text-secondary">
              Modul Pembelajaran Fikih Berbasis Progressive Web Apps untuk siswa
              MTs As&apos;adiyah No. 2 Bontouse
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-text-primary">
              Navigasi
            </h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="/blogs"
                className="text-sm text-text-secondary hover:text-primary-main transition-colors"
              >
                Blog
              </Link>
              <Link
                href="/about"
                className="text-sm text-text-secondary hover:text-primary-main transition-colors"
              >
                Tentang
              </Link>
              <Link
                href="/help"
                className="text-sm text-text-secondary hover:text-primary-main transition-colors"
              >
                Bantuan
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-text-primary">
              Kontak
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-text-disabled" />
                <p className="text-sm text-text-secondary">
                  AWATA Jl. Ujungkessi (Samping Barat Mesjid Zam-Zam) Desa
                  Mannagae Kec. Tanasitolo, Wajo SUL-SEL, Indonesia
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-text-disabled" />
                <p className="text-sm text-text-secondary">
                  kurnhyalcantara@gmail.com
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-text-disabled" />
                <p className="text-sm text-text-secondary">
                  +62 823-7252-7221 (chat only)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-border pt-6 text-center">
          <p className="text-sm text-text-secondary">
            {currentYear} &copy; Kurniawan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
