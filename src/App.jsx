import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Work from './pages/work/Work'
import About from './pages/About/About'
import SelectedWork from './pages/select/SelectedWork'
import Beyond from './pages/beyond/Beyond'

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Work />
      <About />
      <SelectedWork />
      <Beyond/>
    </div>
  )
}

export default App