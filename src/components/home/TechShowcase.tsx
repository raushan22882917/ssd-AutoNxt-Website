import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";

/* ── STATIC CONFIG FOR TECH SHOWCASE TABS ── */
const STATIC_TECH_TABS = [
  {
    id: "motor",
    image: "/images/products/motor.webp",
  },
  {
    id: "battery",
    image: "/images/products/battery.webp",
  },
];

function TechShowcase() {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState(0);

  const techTabs = t.home.techTabs.map((tab, i) => {
    const staticConfig = STATIC_TECH_TABS[i] || STATIC_TECH_TABS[0];
    return {
      ...staticConfig,
      label: tab.label,
      title: tab.title,
      subtitle: tab.subtitle,
      desc: tab.desc,
      specs: tab.specs,
    };
  });

  const tab = techTabs[activeTab] || techTabs[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      {/* Left: info */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="space-y-8"
      >
        <div>
          <p className="mb-3 text-sm font-semibold text-primary">
            {t.home.techTag}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-tight text-foreground">
            {t.home.techHeading}
          </h2>
          
        </div>

        {/* Tabs */}
        <div className="flex w-fit gap-1 rounded-xl bg-foreground/5 p-1">
          {techTabs.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(i)}
              aria-pressed={activeTab === i}
              className={`rounded-lg px-6 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                activeTab === i
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-5"
          >
            <div>
              <p className="mb-1 text-sm text-muted-foreground">{tab.subtitle}</p>
              <h3 className="font-display text-2xl font-semibold text-foreground">{tab.title}</h3>
              <p className="text-muted-foreground mt-2 leading-relaxed">{tab.desc}</p>
            </div>

            <dl className="grid grid-cols-2 gap-x-8">
              {tab.specs.map((s) => (
                <div key={s.label} className="border-t border-foreground/15 py-4">
                  <dt className="text-sm text-muted-foreground">{s.label}</dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-foreground">{s.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Right: picture */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative w-full overflow-hidden rounded-2xl bg-card"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="aspect-[4/3] w-full lg:aspect-auto lg:h-[440px]"
          >
            <div className="flex h-full w-full items-center justify-center p-6 lg:p-10">
              <img src={tab.image} alt={tab.title} className="max-h-full w-auto object-contain" loading="lazy" />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Caption */}
        <div className="border-t border-border px-5 py-4">
          <p className="text-sm font-semibold text-foreground">{tab.title}</p>
          <p className="text-sm text-muted-foreground">{tab.subtitle}</p>
        </div>
      </motion.div>
    </div>
  );
}
export default TechShowcase;
