"use client"

import { NavigationMenuBar } from "@/components/navigation-menu-bar"
import { motion } from "framer-motion"
import { Hero } from "./components/hero"
import { ServicesSection } from "./components/services"
import { HowItWorks } from "./components/how-it-works"
import { ContactUs } from "./components/contact-us"

export default function Page() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex min-h-svh flex-col"
    >
      <NavigationMenuBar />
      <Hero />
      <ServicesSection />
      <HowItWorks />
      <ContactUs />
    </motion.div>
  )
}
