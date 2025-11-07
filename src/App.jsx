import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Menu from './components/Menu/Menu'
import Hero from './components/Hero/Hero'
import Filmes from './components/Filmes/Filmes'


const App = () => {
  return (
    <div>
      <Navbar />
      <Menu />
      <Hero />
      <Filmes />
    </div>
  )
}

export default App