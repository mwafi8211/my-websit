import type { Variants } from "framer-motion";
import { motion } from "framer-motion";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { useStore } from "../store/useStore";
import { useSettings } from "../hooks/useSettings";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const bubble: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

function SectionHeading({ children }: { children: string }) {
  return (
    <div className="relative flex items-center gap-4 mb-6">
      <span className="flex-1 h-px bg-gradient-to-l from-transparent to-rose-gold/50" />
      <h2 className="text-lg font-bold tracking-wide text-rose-gold px-5 py-2 rounded-full border border-rose-gold/30 bg-midnight-light/50 shadow-lg shadow-velvet/20">
        {children}
      </h2>
      <span className="flex-1 h-px bg-gradient-to-r from-transparent to-rose-gold/50" />
    </div>
  );
}

export default function TermsPage() {
  const { lang, setActivePage } = useStore();
  const { settings } = useSettings();
  const ar = lang === "ar";

  const freeThreshold = settings.free_shipping_threshold || 1000;
  const shippingCost = settings.default_shipping_cost || 65;

  const sections: { title: string; lines: string[] }[] = ar
    ? [
        {
          title: "مين إحنا",
          lines: [
            "السعادة الزوجية متجر إلكترونى مصرى ببيع منتجات العناية والخصوصية للبالغين، والتوصيل لكل المحافظات.",
            "الموقع مخصص للبالغين 18 سنة أو أكثر.",
          ],
        },
        {
          title: "الطلبات والدفع",
          lines: [
            "بتقدر تطلب من الموقع على طول من غير ما تعمل حساب.",
            "طرق الدفع: الدفع عند الاستلام (كاش للمندوب) أو تحويل على المحفظة مع رفع صورة إثبات التحويل.",
            "بعد ما تبعت الطلب، بيتأكد عليه فريقنا ويتواصل معاك على رقم الموبايل اللى كتبته قبل الشحن.",
            "من حقنا نأجل أو نلغى أى طلب لو الرقم مش بيرد أو البيانات ناقصة.",
          ],
        },
        {
          title: "الشحن والتوصيل",
          lines: [
            `مصاريف الشحن ${shippingCost} ج.م على كل الطلبات، والشحن مجانى للطلبات ${freeThreshold} ج.م أو أكتر.`,
            "مدة التوصيل من 2 لـ 5 أيام عمل حسب المحافظة.",
            "التغليف سرى بالكامل: مفيش أى اسم أو وصف للمنتج على الشنطة من بره.",
          ],
        },
        {
          title: "الاستبدال والإرجاع",
          lines: [
            "يمكنك الإرجاع، ولكن في هذه الحالة يتم دفع مصاريف الشحن للمندوب.",
            "المنتج لازم يكون مقفول ومستخدمش، وفى تغليفه الأصلى.",
            "لو وصلك منتج تالف أو غلط، كلمنا على نفس اليوم وهنستبدله على حسابنا.",
          ],
        },
        {
          title: "الخصوصية والسرية",
          lines: [
            "بياناتك (الاسم، الرقم، العنوان) بتستخدم للتوصيل بس، ومش بتتشارك مع أى حد تانى.",
            "مش بنطلب إذن اللوكيشن ولا بنتبع مكانك.",
            "تفاصيل أكتر فى صفحة الخصوصية.",
          ],
        },
      ]
    : [
        {
          title: "Who We Are",
          lines: [
            "Marital Happiness is an Egyptian online store selling intimate care and wellness products, with delivery to all governorates.",
            "This store is intended for adults aged 18 and over.",
          ],
        },
        {
          title: "Orders & Payment",
          lines: [
            "You can order directly from the site without creating an account.",
            "Payment methods: cash on delivery, or a wallet transfer with a screenshot of the transfer uploaded.",
            "After you place an order, our team confirms it and contacts you on the mobile number you gave before shipping.",
            "We may hold or cancel an order if the number does not answer or the details are incomplete.",
          ],
        },
        {
          title: "Shipping & Delivery",
          lines: [
            `Shipping is ${shippingCost} EGP per order, and free on orders of ${freeThreshold} EGP or more.`,
            "Delivery takes 2 to 5 working days depending on the governorate.",
            "Packaging is completely discreet: nothing on the outside shows the store name or what is inside.",
          ],
        },
        {
          title: "Returns & Exchanges",
          lines: [
            "Returns are accepted, but in that case the return shipping cost is paid to the courier.",
            "The item must be unopened, unused, and in its original packaging.",
            "If an item arrives damaged or wrong, contact us the same day and we will replace it at our cost.",
          ],
        },
        {
          title: "Privacy",
          lines: [
            "Your details (name, phone, address) are used for delivery only and are not shared with anyone else.",
            "We never request location permission or track where you are.",
            "More detail on the privacy page.",
          ],
        },
      ];

  return (
    <div className="min-h-screen pt-[clamp(6rem,14vw,8rem)] pb-[clamp(2rem,6vw,4rem)]">
      <div className="fluid-wrap max-w-3xl">
        <button
          onClick={() => setActivePage("home")}
          className="flex items-center gap-2 text-soft-white/70 hover:text-rose-gold transition-colors text-sm mb-6"
        >
          <ArrowRight className="w-4 h-4" />
          {ar ? "رجوع للرئيسية" : "Back to home"}
        </button>

        <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
          <motion.div variants={bubble} className="text-center">
            <h1 className="text-[clamp(1.6rem,5vw,2.4rem)] font-bold text-gradient font-heading mb-2">
              {ar ? "الشروط والأحكام" : "Terms & Conditions"}
            </h1>
            <p className="text-soft-white/70 text-sm">
              {ar ? "آخر تحديث: ديسمبر 2026" : "Last updated: December 2026"}
            </p>
          </motion.div>

          {sections.map((s) => (
            <motion.section key={s.title} variants={bubble}>
              <SectionHeading>{s.title}</SectionHeading>
              <ul className="space-y-3">
                {s.lines.map((line) => (
                  <li
                    key={line}
                    className="list-disc ms-5 ps-1 marker:text-rose-gold text-soft-white/70 text-sm leading-relaxed"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </motion.section>
          ))}

          <motion.section variants={bubble}>
            <SectionHeading>{ar ? "التواصل" : "Contact"}</SectionHeading>
            <div className="flex flex-wrap gap-4">
              <a
                href={`tel:${settings.wallet_number}`}
                className="flex items-center gap-2 text-soft-white/70 hover:text-rose-gold transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                <span dir="ltr">{settings.wallet_number}</span>
              </a>
              <a
                href={`https://wa.me/${settings.whatsapp_number}`}
                className="flex items-center gap-2 text-soft-white/70 hover:text-rose-gold transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </motion.section>
        </motion.div>
      </div>
    </div>
  );
}
