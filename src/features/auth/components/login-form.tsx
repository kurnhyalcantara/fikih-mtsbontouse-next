'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useLogin } from '@/hooks/use-auth';
import { useAuthStore } from '@/store/auth-store';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/config/constants';

export function LoginForm() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const login = useLogin();

  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ mobile?: string; password?: string }>({});

  const isDisabled = !mobile || !password || password.length < 4;

  useEffect(() => {
    if (isAuthenticated) {
      router.push(ROUTES.DASHBOARD);
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      await login.mutateAsync({ mobile, password });
      toast.success('Login berhasil');
      setTimeout(() => {
        router.push(ROUTES.DASHBOARD);
      }, 500);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { id?: string; msg?: string } } };
      const errorId = err?.response?.data?.id;
      const errorMsg = err?.response?.data?.msg || 'Login gagal';

      switch (errorId) {
        case 'account_not_registered':
          setErrors({ mobile: errorMsg });
          break;
        case 'wrong_password':
          setErrors({ password: errorMsg });
          break;
        default:
          toast.error(errorMsg);
      }
    }
  };

  return (
    <div className="w-full max-w-md px-4">
      <div className="rounded-xl border border-border bg-white p-8 shadow-sm md:p-10">
        <form onSubmit={handleSubmit}>
          <h1 className="text-center text-3xl font-bold text-text-primary">Halo!</h1>
          <p className="mt-2 text-center text-text-secondary mb-8">
            Masuk untuk belajar sekarang
          </p>

          <div className="space-y-5">
            <Input
              id="mobile"
              label="No. HP"
              type="text"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              error={errors.mobile}
              placeholder="Masukkan nomor HP"
              onFocus={() => setErrors((prev) => ({ ...prev, mobile: undefined }))}
            />

            <div className="relative">
              <Input
                id="password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
                placeholder="Masukkan password"
                onFocus={() => setErrors((prev) => ({ ...prev, password: undefined }))}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-text-disabled hover:text-text-secondary"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            className="mt-6 w-full"
            disabled={isDisabled}
            isLoading={login.isPending}
          >
            Masuk
          </Button>

          <p className="mt-4 text-center text-sm text-text-secondary">
            Belum punya akun?{' '}
            <Link
              href={ROUTES.REGISTRATION}
              className="font-semibold text-primary-main hover:underline"
            >
              Daftar
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
