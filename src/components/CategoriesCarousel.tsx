import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useCategories } from '../hooks/useCategories';

export default function CategoriesCarousel() {
  const { lang, setActivePage } = useStore();
  const { categories } = useCategories();
  const displayCategories = categories.filter(c => c.id !== 'all');
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = 200;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <div className="rounded-2xl border border-line bg-surface/60 p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-soft-white">
          {lang === 'ar' ? 'تصفح الأقسام' : 'Browse categories'}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('right')}
            aria-label="previous"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-soft-white/60 transition-colors hover:border-white/25 hover:text-soft-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => scroll('left')}
            aria-label="next"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-soft-white/60 transition-colors hover:border-white/25 hover:text-soft-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
        {displayCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActivePage('products')}
            className="flex w-[132px] flex-shrink-0 flex-col items-center gap-2 rounded-xl border border-line bg-midnight-light/60 p-3 transition-colors hover:border-white/20"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-velvet/12 text-xl">
              {cat.icon}
            </span>
            <span className="line-clamp-1 text-center text-[0.78rem] font-medium text-soft-white/80">
              {lang === 'ar' ? cat.name : cat.nameEn}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
