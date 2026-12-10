import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { supabase } from '../lib/supabase';

export default function StatsSection() {
  const { lang } = useStore();
  const [productCount, setProductCount] = useState<number | null>(null);

  useEffect(() => {
    supabase
      .from('products')
      .select('id', { count: 'exact', head: true })
      .eq('is_active', true)
      .then(({ count }) => { if (typeof count === 'number') setProductCount(count); });
  }, []);

  const stats = [
    productCount && productCount > 0
      ? { value: `${productCount}`, labelAr: 'منتج متاح', labelEn: 'Products' }
      : { value: '—', labelAr: 'منتجات مختارة', labelEn: 'Curated gifts' },
    { value: '2-5', labelAr: 'أيام توصيل', labelEn: 'Days delivery' },
    { value: 'سرى', labelAr: 'تغليف', labelEn: 'Discreet packing' },
    { value: 'COD', labelAr: 'الدفع عند الاستلام', labelEn: 'Cash on delivery' },
  ];

  return (
    <section className="border-y border-line">
      <div className="container-x">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-line rtl:md:divide-x-reverse">
          {stats.map((stat, index) => (
            <div key={index} className="py-6 md:py-8 px-4 text-center">
              <p className="text-[clamp(1.35rem,2.6vw,1.85rem)] font-bold text-rose-gold leading-none mb-2">
                {stat.value}
              </p>
              <p className="text-xs text-soft-white/55">{lang === 'ar' ? stat.labelAr : stat.labelEn}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
