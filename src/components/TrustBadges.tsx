import { Lock, Truck, Shield } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function TrustBadges() {
  const { lang } = useStore();
  const badges = [
    { icon: Lock, titleAr: 'خصوصية تامة', titleEn: 'Complete privacy', descAr: 'تغليف سرى 100%', descEn: '100% discreet' },
    { icon: Truck, titleAr: 'توصيل سريع', titleEn: 'Fast delivery', descAr: '2-5 أيام عمل', descEn: '2-5 days' },
    { icon: Shield, titleAr: 'ضمان الجودة', titleEn: 'Quality guarantee', descAr: 'منتجات أصلية', descEn: '100% authentic' },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 sm:gap-6">
      {badges.map((badge, index) => (
        <div key={index} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:items-start sm:text-start sm:gap-3">
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-line bg-white/[0.03]">
            <badge.icon className="h-4 w-4 text-rose-gold" />
          </span>
          <div>
            <p className="text-[0.8rem] font-semibold text-soft-white">{lang === 'ar' ? badge.titleAr : badge.titleEn}</p>
            <p className="text-[0.72rem] text-soft-white/50">{lang === 'ar' ? badge.descAr : badge.descEn}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
