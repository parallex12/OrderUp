"use client"

import { useTranslation } from "@/app/i18n/LanguageProvider"
import { ServiceCard } from "./ServiceCard"
import { motion } from "framer-motion"
import { services } from "@/lib/utils"

export function ServicesSection() {
  const { t } = useTranslation()

  return (
    <section className="px-4 py-12 md:px-10 bg-accent">
      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8 text-center text-2xl font-bold text-secondary md:text-3xl"
      >
        {t("services.title")}
      </motion.h2>

      {/* GRID */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid gap-6 md:grid-cols-3"
      >
        {services.map((s) => (
          <ServiceCard
            key={s.key}
            title={t(`services.${s.key}.title`)}
            description={t(`services.${s.key}.description`)}
            buttonText={t(`services.${s.key}.button`)}
            image={s.image}
          />
        ))}
      </motion.div>
    </section>
  )
}
