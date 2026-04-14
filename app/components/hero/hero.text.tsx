"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useTranslation } from "@/app/i18n/LanguageProvider"
import { container, item } from "./hero.motion"

export function HeroText() {
  const { t } = useTranslation()

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex w-full flex-col gap-4 text-center md:w-1/2 md:text-start"
    >
      <motion.h1 variants={item} className="text-3xl font-black md:text-5xl">
        {t("orderUpHero.title")}
      </motion.h1>

      <motion.h2 variants={item} className="text-2xl font-black md:text-3xl">
        {t("orderUpHero.appTitle")}{" "}
        <span className="inline-block rounded-md bg-pink-600 px-2 text-white">
          OrderUp
        </span>
      </motion.h2>

      <motion.p variants={item} className="text-base font-semibold md:text-lg">
        {t("orderUpHero.subtitle")}
      </motion.p>

      <motion.div variants={item}>
        <Button className="w-full bg-black px-6 py-5 text-white md:w-fit">
          {t("orderNow")}
        </Button>
      </motion.div>
    </motion.div>
  )
}
