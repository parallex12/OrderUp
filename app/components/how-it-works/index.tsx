"use client"

import { useTranslation } from "@/app/i18n/LanguageProvider"
import { motion } from "framer-motion"
import Image from "next/image"

const steps = [
  {
    key: "browse",
    image: "/images/howItWorks/search.jpg",
  },
  {
    key: "order",
    image: "/images/howItWorks/order.jpg",
  },
  {
    key: "track",
    image: "/images/howItWorks/track.jpg",
  },
  {
    key: "deliver",
    image: "/images/howItWorks/delivery.jpg",
  },
]

export function HowItWorks() {
  const { t } = useTranslation()

  return (
    <section className="px-4 py-10 md:px-10">
      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8 text-center text-2xl font-bold text-secondary md:text-3xl"
      >
        {t("howItWorks.title")}
      </motion.h2>

      {/* CENTER WRAPPER */}
      <div className="mx-auto flex max-w-4xl flex-col gap-10">
        {steps.map((step, index) => {
          const isReversed = index % 2 === 0

          return (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4 }}
              className={`flex flex-col items-center gap-5 md:flex-row md:gap-8 ${
                isReversed ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* TEXT */}
              <div className="w-full md:w-1/2">
                <h3 className="text-lg font-bold text-secondary md:text-xl">
                  {t(`howItWorks.${step.key}.title`)}
                </h3>

                <p className="mt-1 text-xs text-muted-foreground md:text-sm">
                  {t(`howItWorks.${step.key}.description`)}
                </p>
              </div>

              {/* IMAGE (SMALL + CENTERED) */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="flex w-full justify-center md:w-1/2"
              >
                <Image
                  src={step.image}
                  alt={step.key}
                  width={400}
                  height={400}
                  className="h-auto w-[220px] sm:w-[260px] md:w-[340px]"
                />
              </motion.div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
