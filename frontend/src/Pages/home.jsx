import React from 'react'
import Hero from '../Components/Hero'
import PremiumTats from '../Components/PremiumTats'
import CategoriesList from '../Components/categoriesList'
import LatestInk from '../Components/LatestInk'

const Home = () => {
  return(
      <div>
        <Hero />
        <PremiumTats />
        <CategoriesList />
        <LatestInk />
      </div>
    )
}

export default Home