'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Menu, X, Search, LogOut, User, LayoutDashboard } from 'lucide-react';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';
import { LOGO_URL, ROUTES } from '@/config/constants';
import { useAuthStore } from '@/store/auth-store';
import { useCurrentUser, useLogout } from '@/hooks/use-auth';
import { getInitials } from '@/lib/utils';

export function Navbar() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { data: user } = useCurrentUser();
  const logout = useLogout();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = async () => {
    try {
      await logout.mutateAsync();
      toast.success('Logout berhasil');
      router.push(ROUTES.LOGIN);
    } catch {
      toast.error('Gagal logout');
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    router.push(`${ROUTES.COURSES}?search=${e.target.value}`);
  };

  const getDashboardRoute = () => {
    if (!user) return ROUTES.DASHBOARD;
    switch (user.type) {
      case 'instructor':
        return ROUTES.INSTRUCTOR_DASHBOARD;
      case 'parent':
        return ROUTES.PARENT_DASHBOARD;
      default:
        return ROUTES.DASHBOARD;
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-text-secondary hover:text-text-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link href={ROUTES.HOME} className="flex items-center gap-2">
          {/* <Image src={LOGO_URL} alt="Logo" width={36} height={36} className="rounded" /> */}
          <span className="hidden sm:inline-block text-lg font-black text-primary-main">
            Fikih MTs Bontouse
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href={ROUTES.COURSES}
            className="text-sm font-bold text-text-primary hover:text-primary-main transition-colors"
          >
            Materi
          </Link>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
            <input
              type="text"
              placeholder="Cari materi"
              value={searchQuery}
              onChange={handleSearch}
              className="h-9 w-48 rounded-full border border-border bg-gray-50 pl-9 pr-4 text-sm placeholder:text-text-disabled focus:border-primary-main focus:outline-none focus:ring-1 focus:ring-primary-main"
            />
          </div>

          <Link
            href={ROUTES.BLOGS}
            className="text-sm font-bold text-text-primary hover:text-primary-main transition-colors"
          >
            Blog
          </Link>

          <Link
            href="/about"
            className="text-sm font-bold text-text-primary hover:text-primary-main transition-colors"
          >
            Tentang
          </Link>
        </nav>

        {/* Auth section */}
        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="relative group">
              <button className="flex items-center gap-2 rounded-full bg-primary-main/10 px-3 py-1.5 text-sm font-semibold text-primary-main hover:bg-primary-main/20 transition-colors">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-main text-xs font-bold text-white">
                  {getInitials(user.name || 'U')}
                </span>
                <span className="hidden sm:inline">{user.name?.split(' ')[0]}</span>
              </button>

              {/* Dropdown */}
              <div className="invisible absolute right-0 top-full mt-2 w-48 rounded-lg border border-border bg-white py-2 shadow-lg opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                <Link
                  href={getDashboardRoute()}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-text-primary hover:bg-gray-50"
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>
                <Link
                  href={ROUTES.PROFILE}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-text-primary hover:bg-gray-50"
                >
                  <User size={16} />
                  Profil
                </Link>
                <hr className="my-1 border-border" />
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut size={16} />
                  Keluar
                </button>
              </div>
            </div>
          ) : (
            <Link
              href={ROUTES.LOGIN}
              className="inline-flex items-center justify-center rounded-full bg-primary-main px-5 py-2 text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
            >
              Masuk
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden border-t border-border bg-white overflow-hidden transition-all',
          mobileMenuOpen ? 'max-h-64 py-4' : 'max-h-0'
        )}
      >
        <nav className="flex flex-col gap-2 px-4">
          <Link
            href={ROUTES.COURSES}
            className="rounded-lg px-3 py-2 text-sm font-bold text-text-primary hover:bg-gray-50"
            onClick={() => setMobileMenuOpen(false)}
          >
            Materi
          </Link>
          <Link
            href={ROUTES.BLOGS}
            className="rounded-lg px-3 py-2 text-sm font-bold text-text-primary hover:bg-gray-50"
            onClick={() => setMobileMenuOpen(false)}
          >
            Blog
          </Link>
          <Link
            href="/about"
            className="rounded-lg px-3 py-2 text-sm font-bold text-text-primary hover:bg-gray-50"
            onClick={() => setMobileMenuOpen(false)}
          >
            Tentang
          </Link>
          <div className="relative mt-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
            <input
              type="text"
              placeholder="Cari materi"
              value={searchQuery}
              onChange={handleSearch}
              className="h-9 w-full rounded-full border border-border bg-gray-50 pl-9 pr-4 text-sm placeholder:text-text-disabled focus:border-primary-main focus:outline-none"
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
