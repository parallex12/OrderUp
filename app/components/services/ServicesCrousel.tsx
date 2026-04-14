"use client"

import * as React from "react"
import { ServiceCard } from "./ServiceCard"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { services } from "@/lib/utils"
import { useTranslation } from "@/app/i18n/LanguageProvider"

export function ServicesCarousel() {
  const { t } = useTranslation()

  return (
    <div className="w-full px-4 md:px-10">
      {/* CAROUSEL */}
      <Carousel
        opts={{
          align: "start",
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2">
          {services.map((s, index) => (
            <CarouselItem
              key={index}
              className="basis-full md:basis-1/2 lg:basis-1/3"
            >
              <div className="h-full p-2">
                {/* <ServiceCard {...service} /> */}
                <ServiceCard
                  key={s.key}
                  title={t(`services.${s.key}.title`)}
                  description={t(`services.${s.key}.description`)}
                  buttonText={t(`services.${s.key}.button`)}
                  image={s.image}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* arrows (desktop only cleaner UX) */}
        <div className="hidden md:block">
          <CarouselPrevious  />
          <CarouselNext />
        </div>
      </Carousel>
    </div>
  )
}
