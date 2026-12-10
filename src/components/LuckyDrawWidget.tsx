import { useEffect } from "react";
import { motion } from "framer-motion";
import { useStore } from "../store/useStore";

export default function LuckyDrawWidget() {
  const { lang, cart, luckyDrawMinOrder, fetchLuckyDrawMinOrder } = useStore();

  useEffect(() => {
    fetchLuckyDrawMinOrder();
  }, []);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const remaining = Math.max(luckyDrawMinOrder - subtotal, 0);
  const percent = Math.min((subtotal / luckyDrawMinOrder) * 100, 100);
  const qualified = remaining <= 0;

  return (
    <div className="relative z-40 flex w-full items-center gap-3 border-b border-line bg-surface/80 px-[clamp(0.8rem,3vw,1.5rem)] py-[clamp(0.45rem,1.4vw,0.7rem)] backdrop-blur-sm">
      <div className="relative w-[clamp(2.4rem,6.5vw,3.1rem)] h-[clamp(2.4rem,6.5vw,3.1rem)] flex-shrink-0 flex items-center justify-center">
        <span className="text-[clamp(1.4rem,4vw,1.8rem)]">🎁</span>
      </div>

      <div className="min-w-0 flex-1">
        <motion.p
          key={qualified ? "done" : remaining}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[clamp(0.8rem,2vw,0.95rem)] font-medium leading-tight text-soft-white/80"
        >
          {qualified
            ? lang === "ar"
              ? "🎉 طلبك مؤهل للسحب!"
              : "🎉 You qualify!"
            : lang === "ar"
              ? `ناقصك ${remaining} ج.م للسحب`
              : `${remaining} EGP to enter`}
        </motion.p>
        <div className="w-full h-[clamp(0.3rem,0.8vw,0.4rem)] bg-black/25 rounded-full mt-1 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-velvet"
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </div>
      </div>
    </div>
  );
}