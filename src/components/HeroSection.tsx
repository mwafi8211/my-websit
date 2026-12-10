import { motion } from "framer-motion";
import { Sparkles, ArrowLeft } from "lucide-react";
import TrustBadges from "./TrustBadges";
import { useStore } from "../store/useStore";
import HeartShippingBanner from "./HeartShippingBanner";
import CategoriesCarousel from "./CategoriesCarousel";

export default function HeroSection() {
  const { lang, setActivePage } = useStore();

  return (
    <section className="relative overflow-hidden pt-[clamp(7rem,13vw,9.5rem)] pb-[clamp(2.5rem,6vw,4rem)]">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://images.pexels.com/photos/6207825/pexels-photo-6207825.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920)`,
          }}
        />
        <div className="absolute inset-0 bg-midnight/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight/90 via-midnight/70 to-midnight" />
      </div>

      <div className="relative z-10 container-x">
        <div className="max-w-[620px]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {lang === "ar" ? "مجموعة جديدة" : "New collection"}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="h-display text-soft-white mb-4"
          >
            {lang === "ar" ? "السعادة الزوجية" : "Marital Happiness"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="lead max-w-[520px] mb-3"
          >
            {lang === "ar"
              ? "مش مجرد منتجات... دي أول خطوة في ليلة مش هتتنسى"
              : "Not just products... It's the first step to an unforgettable night"}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="text-sm text-soft-white/55 max-w-[520px] mb-8"
          >
            {lang === "ar"
              ? "اكتشف مجموعة حصرية من المنتجات المصممة خصيصاً لإضافة لمسة سحرية على حياتكم الزوجية"
              : "Discover an exclusive collection designed to add magic to your married life"}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="flex flex-wrap items-center gap-3 mb-6"
          >
            <button onClick={() => setActivePage("products")} className="btn btn-primary">
              {lang === "ar" ? "تسوق الآن" : "Shop now"}
              <ArrowLeft className="w-4 h-4 rtl:block ltr:hidden" />
              <ArrowLeft className="w-4 h-4 rtl:hidden ltr:block rotate-180" />
            </button>
            <button onClick={() => setActivePage("privacy")} className="btn btn-ghost">
              {lang === "ar" ? "خصوصيتك" : "Your privacy"}
            </button>
          </motion.div>

          <div className="max-w-[420px] mb-10">
            <HeartShippingBanner />
          </div>

          <TrustBadges />
        </div>

        <div className="mt-[clamp(2.5rem,6vw,4rem)]">
          <CategoriesCarousel />
        </div>
      </div>
    </section>
  );
}
