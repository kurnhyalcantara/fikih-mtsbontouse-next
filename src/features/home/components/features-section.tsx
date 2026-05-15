import { Clock, FileText, Monitor } from 'lucide-react';
import type { ReactNode } from 'react';

interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Clock className="h-12 w-12 text-primary-main" />,
    title: 'Belajar Dengan Kecepatanmu Sendiri',
    description:
      'Nikmati pembelajaran dari rumah tanpa mengatur jadwal dan mudah untuk mengikuti metode yang diberikan',
  },
  {
    icon: <FileText className="h-12 w-12 text-primary-main" />,
    title: 'Latihan Soal',
    description:
      'Kumpulan bank soal yang bisa diakses untuk memudahkan proses belajar. Bank soal ini juga dilengkapi dengan pembahasan pada setiap soalnya',
  },
  {
    icon: <Monitor className="h-12 w-12 text-primary-main" />,
    title: 'Multi Platform',
    description:
      'E-Modul ini dapat diakses baik di laptop maupun di smartphone. Anda pun juga dapat menginstallnya tanpa perlu mengingat link aplikasinya',
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-surface py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-main">
            FITUR KAMI
          </p>
          <h2 className="mt-2 text-2xl font-bold text-text-primary md:text-3xl">
            Fitur Kami Siap Membantu Kamu!
          </h2>
          <p className="mt-3 text-text-secondary">
            Kami menyediakan fitur-fitur menarik untuk memudahkan proses belajarmu
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-xl border border-border bg-white p-8 text-center transition-shadow hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary-main/10">
                {feature.icon}
              </div>
              <h3 className="mb-3 text-lg font-bold text-text-primary">
                {feature.title}
              </h3>
              <p className="text-sm text-text-secondary">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
