import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Profil',
};

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-text-primary md:text-3xl">
        Profil Saya
      </h1>
      {/* TODO: Migrate profile page */}
      <div className="mt-8 rounded-xl border border-border bg-surface p-8 text-center">
        <p className="text-text-secondary">Fitur profil sedang dalam pengembangan</p>
      </div>
    </div>
  );
}
