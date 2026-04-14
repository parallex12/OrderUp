"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Globe } from "lucide-react"
import { motion } from "framer-motion"

import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
} from "@/components/ui/navigation-menu"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Button } from "@/components/ui/button"
import { useTranslation } from "@/app/i18n/LanguageProvider"

export function NavigationMenuBar() {
  const { t, lang, setLang } = useTranslation()
  const dir = lang === "ar" ? "rtl" : "ltr"

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex w-full items-center justify-between border-b px-6 py-2"
    >
      {/* LOGO */}
      <motion.div
        initial={{ opacity: 0, x: dir === "rtl" ? 20 : -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Link href="/" className="flex items-center bg-accent-foreground  rounded-xl">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={300}
            height={300}
            className="h-auto w-30 aspect-auto object-contain"
          />
        </Link>
      </motion.div>

      {/* NAV */}
      <NavigationMenu>
        <NavigationMenuList
          className={`flex items-center gap-4 ${
            dir === "rtl" ? "flex-row-reverse" : ""
          }`}
        >
          {/* BUTTON */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <NavigationMenuItem>
              <Button
                asChild
                size="lg"
                className="hidden! md:inline-flex! h-12 bg-primary px-6 font-semibold text-white transition-transform duration-200 hover:scale-105"
              >
                <Link href="/docs">{t("downloadApp")}</Link>
              </Button>
            </NavigationMenuItem>
          </motion.div>

          {/* LANGUAGE SELECT */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <NavigationMenuItem>
              <Select
                value={lang}
                onValueChange={(v) => setLang(v as "en" | "ar")}
              >
                <SelectTrigger className="w-auto font-semibold transition-all duration-200 hover:scale-105">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    <SelectValue />
                  </div>
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ar">عربي</SelectItem>
                </SelectContent>
              </Select>
            </NavigationMenuItem>
          </motion.div>
        </NavigationMenuList>
      </NavigationMenu>
    </motion.div>
  )
}