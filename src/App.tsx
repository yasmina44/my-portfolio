import { MotionConfig } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Hobbies } from './components/Hobbies'
import { Profile } from './components/Profile'
import { Work } from './components/Work'
import {
  fallbackPortfolio,
  fetchPortfolio,
  type PortfolioData,
} from './lib/api'

function App() {
  const [data, setData] = useState<PortfolioData>(fallbackPortfolio)

  useEffect(() => {
    let active = true

    fetchPortfolio()
      .then((portfolio) => {
        if (active) setData(portfolio)
      })
      .catch((error: unknown) => {
        console.warn(
          'API unavailable — using local portfolio content.',
          error,
        )
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero profile={data.profile} />
        <Work projects={data.projects} />
        <Hobbies hobbies={data.hobbies} />
        <Profile profile={data.profile} />
        <Contact profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
    </MotionConfig>
  )
}

export default App
