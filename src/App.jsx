// import { useState } from 'react'
import { Header} from './components/header/Header.jsx'
// import { Container } from './components/container/Container.jsx'
import { Footer } from './components/footer/Footer.jsx'
import { Hero } from './components/hero/Hero.jsx'


import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
      <>
          <Header/>
          <main>
              <Hero/>
          </main>
          <Footer/>
      </>

  )
}

export default App
