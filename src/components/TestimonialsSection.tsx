import { motion } from 'framer-motion';
import { Quote, User } from 'lucide-react';
import { useStore } from '../store/useStore';

const testimonials = [
  'استلمت الأوردر، جميل جداً والحاجة متغلفة كويس ووصلت كلها مظبوطة في المعاد اللي اتفقنا عليه. والمندوب إنسان زوق ومحترم جداً.',
  'شكراً بجد، الأوردر وصل، تسلم إيدك والله.',
  'الأوردر وصل في المعاد اللي اتفقنا عليه، شكراً جداً ليكم وللمندوب، محترم وزوق جداً.',
  'الأوردر وصل وبجد حاجة حلوة أوي، والمندوب وصل في الوقت المحدد.',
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
            {lang === 'ar' ? 'آراء عميلاتنا' : 'What our customers say'}
          </h2>
          <p className="text-sm text-soft-white/55">
            {lang === 'ar' ? 'كلام حقيقى من عميلات استلموا أوردراتهم' : 'Real words from customers who received their orders'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {testimonials.map((quote, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="card flex flex-col gap-4 p-5 sm:p-6"
            >
              <Quote className="h-6 w-6 text-gold/70" />
              <p className="text-[0.95rem] leading-relaxed text-soft-white/85">{quote}</p>
              <div className="mt-auto flex items-center gap-2.5 border-t border-line pt-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-velvet/15">
                  <User className="h-4 w-4 text-rose-gold" />
                </span>
                <span className="text-[0.8rem] font-medium text-soft-white/55">
                  {lang === 'ar' ? 'عميلة' : 'Customer'}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
