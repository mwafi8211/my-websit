import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useProducts } from '../hooks/useProducts';
import ProductCard from './ProductCard';

export default function FeaturedProducts() {
  const { lang, setActivePage } = useStore();
  const { products } = useProducts();
  const featured = products.filter(p => p.isNew || p.rating >= 4.8).slice(0, 8);

  return (
    <section className="section">
      <div className="container-x">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 text-center">
          <div className="eyebrow mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            {lang === 'ar' ? 'الأكثر مبيعاً' : 'Best sellers'}
          </div>
          <h2 className="h-section text-soft-white mb-2">
            {lang === 'ar' ? 'منتجات مميزة' : 'Featured products'}
          </h2>
          <p className="text-sm text-soft-white/55">{lang === 'ar' ? 'اكتشف أفضل منتجاتنا' : 'Discover our best products'}</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 min-[480px]:grid-cols-3 min-[768px]:grid-cols-4 sm:gap-4">
          {featured.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-10 text-center">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setActivePage('products')}
            className="btn btn-ghost">
            {lang === 'ar' ? 'عرض كل المنتجات' : 'View all products'}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
