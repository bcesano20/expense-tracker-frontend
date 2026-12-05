import { CardsSection, ExpensesSection, Hero, LandingHeader, ReportsSection } from '../components'

export const LandingPage = () => {
  return (
    <>
      <LandingHeader />
      <main>
        <Hero />
        <ExpensesSection />
        <CardsSection />
        <ReportsSection />
      </main>
    </>
  )
}
