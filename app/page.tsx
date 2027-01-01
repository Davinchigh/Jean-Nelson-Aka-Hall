/**
 * Home page: cinema, cited numbers, index, namesake, memories, then the laptop finale.
 */

import { CinemaFinale } from "@/components/home/cinema-finale"
import { CinemaHero } from "@/components/home/cinema-hero"
import { CinemaPlan } from "@/components/home/cinema-plan"
import { CinemaWalk } from "@/components/home/cinema-walk"
import { HomeFacts } from "@/components/home/home-facts"
import { HomeIndex } from "@/components/home/home-index"
import { HomeMemories } from "@/components/home/home-memories"
import { HomeNamesake } from "@/components/home/home-namesake"

/**
 * Assemble the home page from its scenes and quieter sections.
 */
export default function Home() {
  return (
    <>
      <CinemaHero />
      <CinemaPlan />
      <CinemaWalk />
      <HomeFacts />
      <HomeIndex />
      <HomeNamesake />
      <HomeMemories />
      <CinemaFinale />
    </>
  )
}
