import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Truck } from 'lucide-react';
import { useStore, Product } from '../store/useStore';

interface Props { product: Product; index?: number; }

export default function ProductCard({ product, index = 0 }: Props) {
  const { lang, addToCart, addToWishlist, removeFromWishlist, isInWishlist, setSelectedProduct, addFlyingHeart } = useStore();
  const [imageLoaded, setImageLoaded] = useState(false);
  const inWishlist = isInWishlist(product.id);
  const outOfStock = !product.stock || product.stock <= 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (outOfStock) return;
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    addFlyingHeart(rect.left + rect.width / 2, rect.top);
    addToCart(product);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inWishlist) removeFromWishlist(product.id);
    else addToWishlist(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface cursor-pointer transition-colors duration-300 hover:border-white/20"
      onClick={() => setSelectedProduct(product)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-midnight-light">
        {!imageLoaded && <div className="absolute inset-0 animate-pulse bg-midnight-light" />}
        <img
          src={product.image}
          alt={lang === 'ar' ? product.name : product.nameEn}
          className={`h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.04] ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />

        <div className="absolute top-2.5 end-2.5 z-10 flex flex-col items-end gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-midnight/80 px-2.5 py-1 text-[0.68rem] font-semibold text-rose-pink backdrop-blur-sm">
              {lang === 'ar' ? 'جديد' : 'NEW'}
            </span>
          )}
          {product.isOffer && product.discount > 0 && (
            <span className="rounded-full bg-velvet px-2.5 py-1 text-[0.68rem] font-semibold text-white">
              -{product.discount}%
            </span>
          )}
          {product.free_shipping && (
            <span className="inline-flex items-center gap-1 rounded-full bg-midnight/80 px-2.5 py-1 text-[0.68rem] font-semibold text-gold backdrop-blur-sm">
              <Truck className="h-3 w-3" />
              {lang === 'ar' ? 'شحن مجاني' : 'Free ship'}
            </span>
          )}
        </div>

        <button
          onClick={handleWishlist}
          aria-label={lang === 'ar' ? 'المفضلة' : 'Wishlist'}
          className="absolute top-2.5 start-2.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-midnight/60 backdrop-blur-sm transition-colors hover:bg-midnight/85"
        >
          <Heart className="h-4 w-4 text-soft-white" fill={inWishlist ? '#ff5fa8' : 'none'} strokeWidth={2} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <p className="text-[0.68rem] font-medium text-soft-white/45">{lang === 'ar' ? product.category : product.categoryEn}</p>
        <h3 className="line-clamp-1 text-sm font-semibold text-soft-white transition-colors group-hover:text-rose-gold">
          {lang === 'ar' ? product.name : product.nameEn}
        </h3>

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-base font-bold text-rose-gold">
            {product.price} <span className="text-[0.7rem] font-medium">{lang === 'ar' ? 'ج.م' : 'EGP'}</span>
          </span>
          {product.oldPrice && (
            <span className="text-xs text-soft-white/35 line-through">{product.oldPrice}</span>
          )}
        </div>

        <div className="mt-2 flex gap-2">
          <button
            onClick={handleAddToCart}
            disabled={outOfStock}
            className={`flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg text-[0.75rem] font-semibold transition-colors ${
              outOfStock
                ? 'cursor-not-allowed bg-white/5 text-soft-white/40'
                : 'bg-velvet text-white hover:bg-velvet-light'
            }`}
          >
            {outOfStock ? (
              lang === 'ar' ? 'غير متوفر' : 'Out of stock'
            ) : (
              <>
                <ShoppingCart className="h-3.5 w-3.5" />
                {lang === 'ar' ? 'أضف للسلة' : 'Add to cart'}
              </>
            )}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setSelectedProduct(product); }}
            className="flex h-9 items-center justify-center rounded-lg border border-line px-3 text-[0.75rem] font-medium text-soft-white/70 transition-colors hover:border-white/25 hover:text-soft-white"
          >
            {lang === 'ar' ? 'التفاصيل' : 'Details'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
