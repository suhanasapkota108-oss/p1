import React from 'react'
import Hero from './components/[Hero]/Hero'
import Services from './components/[Services]/Services'
import Ourstore from './components/[Our store]/Ourstore'
import Appbanner from './components/[Appbanner.jsx]/Appbanner'
import Footer from './components/[Footer]/Footer'

function App() {
  return (
    <main className="overflow-x-hidden">
      <Hero/>
      <Services/>
      <Ourstore/>
      <Appbanner/>
      <Footer/>
    </main>
  )
}

export default App
