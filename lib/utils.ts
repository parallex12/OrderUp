import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const services = [
  {
    key: "restaurants",
    image: "/images/services/restaurants.avif",
  },
  {
    key: "rides",
    image: "/images/services/rider.jpg",
  },
  {
    key: "market",
    image: "/images/services/ou-market.jpg",
  },
  {
    key: "pickup",
    image: "/images/services/pickup.jpg",
  },
   {
    key: "market2",
    image: "/images/services/ou-market.jpg",
  },
  {
    key: "groceries",
    image: "/images/services/groceries.avif",
  },
]
