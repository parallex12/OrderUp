"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useTranslation } from "@/app/i18n/LanguageProvider"

export function ContactUs() {
  const { t } = useTranslation()

  return (
    <footer className="mt-20 border-t border-white/10 bg-black text-white">
      {/* CONTACT SECTION */}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:px-10">
        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4"
        >
          <h2 className="text-3xl font-black md:text-4xl">
            {t("contact.title")}
          </h2>

          <p className="leading-relaxed text-white/70">
            {t("contact.subtitle")}
          </p>

          <div className="mt-4 space-y-3 text-sm text-white/60">
            <p>
              <span className="font-semibold text-white">
                {t("contact.info.email")}:
              </span>{" "}
              {t("contact.details.emailValue")}
            </p>

            <p>
              <span className="font-semibold text-white">
                {t("contact.info.phone")}:
              </span>{" "}
              {t("contact.details.phoneValue")}
            </p>

            <p>
              <span className="font-semibold text-white">
                {t("contact.info.location")}:
              </span>{" "}
              {t("contact.details.locationValue")}
            </p>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4"
        >
          <Input
            placeholder={t("contact.form.name")}
            className="border-white/10 bg-white/5 text-white placeholder:text-white/40"
          />

          <Input
            placeholder={t("contact.form.email")}
            type="email"
            className="border-white/10 bg-white/5 text-white placeholder:text-white/40"
          />

          <Textarea
            placeholder={t("contact.form.message")}
            rows={5}
            className="border-white/10 bg-white/5 text-white placeholder:text-white/40"
          />

          <Button className="w-full bg-white py-6 text-black transition hover:bg-teal-400">
            {t("contact.form.button")}
          </Button>
        </motion.form>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-white/60 md:flex-row md:px-10">
          <p>{t("contact.copyright")}</p>

          <div className="flex gap-6">
            <Link href="#" className="transition hover:text-white">
              {t("contact.footer.privacy")}
            </Link>
            <Link href="#" className="transition hover:text-white">
              {t("contact.footer.terms")}
            </Link>
            <Link href="#" className="transition hover:text-white">
              {t("contact.footer.support")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
