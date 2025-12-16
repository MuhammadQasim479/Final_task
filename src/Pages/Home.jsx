import React from 'react'
import Hero from '../Components/Home/Hero'
import FilterSection from '../Components/Home/FilterSection'
import SupportBanner from '../Components/Home/SupportBanner'
import Footer from '../Components/Footer'

const Home = () => {
  return (
    <div>
        <Hero />
        <FilterSection />
        <SupportBanner />
        <Footer />
    </div>
  )
}

export default Home