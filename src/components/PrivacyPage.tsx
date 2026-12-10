import { useEffect, useState } from "react";
import type { Variants } from "framer-motion";
import { motion } from "framer-motion";
import { useStore } from "../store/useStore";

interface QA {
  q: string;
  a: string;
}

interface ListItem {
  id: number;
  text: string;
  image: string;
}

interface ListData {
  title: string;
  qaTitle: string;
  qa: QA[];
  rulesTitle: string;
  rules: string[];
  items: ListItem[];
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const bubble: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
};
function SectionHeading({ children }: { children: string }) {
  return (
    <div className="relative flex items-center gap-4 mb-6">
      <span className="flex-1 h-px bg-gradient-to-l from-transparent to-rose-gold/50" />
      <h2 className="text-lg font-bold tracking-wide text-rose-gold px-5 py-2 rounded-full border border-rose-gold/30 bg-midnight-light/50 backdrop-blur-sm shadow-lg shadow-velvet/20">
        {children}
      </h2>
      <span className="flex-1 h-px bg-gradient-to-r from-transparent to-rose-gold/50" />
    </div>
  );
}

export default function PrivacyPage() {
  const { setActivePage } = useStore();
  const [data, setData] = useState<ListData | null>(null);

  useEffect(() => {
    fetch("/data/list.json")
      .then((res) => res.json())
      .then((json: ListData) => setData(json))
      .catch(() => setData(null));
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-soft-white/70">
        جاري التحميل...
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen px-4 py-10 max-w-2xl mx-auto relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-velvet/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -right-20 w-72 h-72 rounded-full bg-rose-gold/10 blur-3xl" />

      <button
        onClick={() => setActivePage("home")}
        className="relative mb-8 px-5 py-2.5 rounded-full bg-gradient-to-r from-velvet to-velvet-light text-white font-bold text-sm shadow-lg shadow-velvet/40 hover:shadow-velvet/60 transition-shadow"
      >
        ← رجوع
      </button>

      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative text-4xl font-bold text-center mb-10 bg-gradient-to-r from-rose-gold to-velvet-light bg-clip-text text-transparent"
      >
        {data.title}
      </motion.h1>

      <SectionHeading>{data.qaTitle}</SectionHeading>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative flex flex-col gap-5 mb-12"
      >
        {data.qa.map((item, i) => (
          <motion.div key={i} variants={bubble} className="flex flex-col gap-2">
            <div className="self-end max-w-[85%] bg-gradient-to-r from-velvet to-velvet-light text-white px-5 py-3 rounded-2xl rounded-bl-sm shadow-lg shadow-velvet/30">
              {item.q}
            </div>
            <div className="self-start max-w-[85%] bg-midnight-light/60 border border-velvet/20 text-soft-white/90 px-5 py-3 rounded-2xl rounded-br-sm leading-relaxed">
              {item.a}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <SectionHeading>{data.rulesTitle}</SectionHeading>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative flex flex-col gap-3 mb-12"
      >
        {data.rules.map((rule, i) => (
          <motion.div
            key={i}
            variants={bubble}
            className="flex items-start gap-3 bg-midnight-light/40 border border-rose-gold/20 rounded-2xl px-5 py-4 backdrop-blur-sm"
          >
            <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-velvet to-rose-gold flex items-center justify-center text-white text-sm font-bold">
              {i + 1}
            </span>
            <p className="text-soft-white/85 leading-relaxed">{rule}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative flex flex-col gap-6"
      >
        {data.items.map((item) => (
          <motion.div
            key={item.id}
            variants={bubble}
            className="bg-midnight-light/30 border border-velvet/20 rounded-3xl p-3 shadow-xl shadow-velvet/10"
          >
            <img
              src={item.image}
              alt=""
              className="w-full rounded-2xl object-cover"
            />
            {item.text && (
              <p className="text-soft-white/85 px-3 pt-3 pb-1 leading-relaxed">
                {item.text}
              </p>
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}