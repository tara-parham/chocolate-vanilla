import Header from './components/layout/Header/Header'
import HeroSection from './components/layout/HeroSection'

export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full">
        <HeroSection />
      </main>
    </>
  )
}
