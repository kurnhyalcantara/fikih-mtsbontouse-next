'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRegister } from '@/hooks/use-auth';
import { useAuthStore } from '@/store/auth-store';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/config/constants';

export function RegistrationForm() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const register = useRegister();

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    type: 'student',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isAuthenticated) {
      router.push(ROUTES.DASHBOARD);
    }
  }, [isAuthenticated, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Nama wajib diisi';
    if (!formData.mobile) newErrors.mobile = 'No. HP wajib diisi';
    if (!formData.password || formData.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Password tidak sama';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await register.mutateAsync({
        name: formData.name,
        mobile: formData.mobile,
        password: formData.password,
        type: formData.type,
      });
      toast.success('Registrasi berhasil! Silakan login.');
      router.push(ROUTES.LOGIN);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { msg?: string } } };
      toast.error(err?.response?.data?.msg || 'Registrasi gagal');
    }
  };

  return (
    <div className="w-full max-w-md px-4">
      <div className="rounded-xl border border-border bg-white p-8 shadow-sm md:p-10">
        <form onSubmit={handleSubmit}>
          <h1 className="text-center text-3xl font-bold text-text-primary">Daftar</h1>
          <p className="mt-2 text-center text-text-secondary mb-8">
            Buat akun untuk mulai belajar
          </p>

          <div className="space-y-4">
            <Input
              id="name"
              name="name"
              label="Nama Lengkap"
              type="text"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="Masukkan nama lengkap"
            />

            <Input
              id="mobile"
              name="mobile"
              label="No. HP"
              type="text"
              value={formData.mobile}
              onChange={handleChange}
              error={errors.mobile}
              placeholder="Masukkan nomor HP"
            />

            <div>
              <label htmlFor="type" className="mb-1.5 block text-sm font-bold text-text-primary">
                Tipe Akun
              </label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-text-primary focus:border-primary-main focus:outline-none focus:ring-1 focus:ring-primary-main"
              >
                <option value="student">Siswa</option>
                <option value="parent">Orang Tua</option>
              </select>
            </div>

            <div className="relative">
              <Input
                id="password"
                name="password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                placeholder="Minimal 6 karakter"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-text-disabled hover:text-text-secondary"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <Input
              id="confirmPassword"
              name="confirmPassword"
              label="Konfirmasi Password"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              placeholder="Ulangi password"
            />
          </div>

          <Button
            type="submit"
            className="mt-6 w-full"
            isLoading={register.isPending}
          >
            Daftar
          </Button>

          <p className="mt-4 text-center text-sm text-text-secondary">
            Sudah punya akun?{' '}
            <Link
              href={ROUTES.LOGIN}
              className="font-semibold text-primary-main hover:underline"
            >
              Masuk
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
