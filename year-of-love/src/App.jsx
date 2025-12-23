import React from 'react'
import MainHero from './components/sections/MainHero'
import Navbar from './components/layout/Navbar'
import Rainbow from './components/svg/Rainbow'
import Smile from './components/svg/Smile'
import Star from './components/svg/Star'
import Flower from './components/svg/Flower'

const App = () => {
  return (
    <div className='min-h-screen bg-cover bg-no-repeat bg-center bg-[url(/images/bg-mo.avif)] md:bg-[url(/images/bg-dt.avif)]'>
      <Navbar/>

      <main>
        <MainHero />
      </main>

      <Rainbow className="w-[45.5%] fixed -top-30 -right-40" />
      <Flower className="w-[7%] fixed top-34 -right-14" />
      <Star />
      <Star />
      <Star />
      <Star />
      <Star />
      <Star />
      <Star />
      <Smile />
      <Smile />
      <Smile />
      <Smile />
      <Smile />
      <Smile />
      <Flower className="w-[9%] fixed bottom-[32%] left-8"/>
      <Rainbow className="w-[36.1%] rotate-180 fixed -bottom-30 -left-40" />
    </div>
  )
}

export default App
