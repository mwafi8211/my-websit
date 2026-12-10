import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useStore } from '../store/useStore';
import review1 from '../assets/reviews/review-1.webp';
import review2 from '../assets/reviews/review-2.webp';
import review3 from '../assets/reviews/review-3.webp';
import review4 from '../assets/reviews/review-4.webp';

const reviews = [
  { src: review1, alt: 'تقييم عميلة: استلمت الأوردر، جميل جداً والحاجة متغلفة كويس ووصلت كلها مظبوطة في المعاد اللي اتفقنا عليه. والمندوب إنسان زوق ومحترم جداً.' },
  { src: review2, alt: 'تقييم عميلة: شكراً بجد، الأوردر وصل، تسلم إيدك والله.' },
  { src: review3, alt: 'تقييم عميلة: الأوردر وصل في المعاد اللي اتفقنا عليه، شكراً جداً ليكم وللمندوب، محترم وزوق جداً.' },
  { src: review4, alt: 'تقييم عميلة: الأوردر وصل وبجد حاجة حلوة أوي، والمندوب وصل في الوقت المحدد.' },
];

export default function TestimonialsSection() {
  const { lang } = useStore();

  return (
    <section className="section">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <div className="eyebrow mb-4">
            <Quote className="h-3.5 w-3.5" />
            {lang === 'ar' ? 'تقييمات' : 'Reviews'}
          </div>
          <h2 className="h-section text-soft-white mb-2">
            {lang === 'ar' ? 'آراء العملاء' : 'What our customers say'}
          </h2>
          <p className="text-sm text-soft-white/55">
            {lang === 'ar' ? 'كلام حقيقى من عملاء استلموا أوردراتهم' : 'Real words from customers who received their orders'}
          </p>
        </motion.div>

        <div className="scrollbar-hide -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2">
          {reviews.map((review, index) => (
            <motion.img
              key={index}
              src={review.src}
              alt={review.alt}
              loading="lazy"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="block w-[88%] shrink-0 snap-start aspect-[480/320] rounded-2xl border border-line object-cover sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
