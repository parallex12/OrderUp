"use client"

import { HeroText } from "./hero.text"
import { HeroImage } from "./hero.image"

export function Hero() {
  return (
    <div className="flex flex-col-reverse items-center justify-between gap-8 px-4 py-10 md:flex-row md:px-10">
      <HeroText />
      <HeroImage />
    </div>
  )
}