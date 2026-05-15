import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard Orang Tua',
};

export default function ParentDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-text-primary md:text-3xl">
        Dashboard Orang Tua
      </h1>
      <p className="mt-2 text-text-secondary">
        Pantau perkembangan belajar anak Anda
      </p>
      {/* TODO: Migrate parent dashboard features */}
      <div className="mt-8 rounded-xl border border-border bg-surface p-8 text-center">
        <p className="text-text-secondary">Fitur sedang dalam pengembangan</p>
      </div>
    </div>
  );
}
