"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function HeroImage() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex w-full justify-center md:w-1/2"
    >
      <Image
        src="/images/heroImg2.png"
        alt="Hero"
        width={500}
        height={500}
        className="h-auto w-full max-w-[350px] md:max-w-[500px]"
        priority
      />
    </motion.div>
  )
}
