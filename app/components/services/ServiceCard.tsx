"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

type ServiceCardProps = {
  title: string
  description: string
  image: string
  buttonText: string
  onClick?: () => void
}

// 🧼 remove accidental trailing dots safely
const cleanText = (text: string) => text?.replace(/\.$/, "").trim()

export function ServiceCard({
  title,
  description,
  image,
  buttonText,
  onClick,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm"
    >
      {/* CONTENT */}
      <div className="flex h-full flex-col justify-between">
        {/* TITLE */}
        <h3 className="pt-4 text-center text-lg font-bold text-secondary md:text-xl">
          {cleanText(title)}
        </h3>

        {/* IMAGE */}
        <div className="relative h-44 w-full px-4 md:h-52">
          <Image src={image} alt={title} fill className="object-contain" />
        </div>

        {/* DESCRIPTION */}
        <p className="px-4 text-center text-sm text-black md:text-base">
          {cleanText(description)}
        </p>

        {/* PUSH BUTTON TO BOTTOM */}
        <div className=" p-4">
          <Button
            onClick={onClick}
            className="w-full bg-black py-5 text-white transition hover:bg-teal-600 md:py-6"
          >
            {cleanText(buttonText)}
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
