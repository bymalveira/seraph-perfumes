import { useAnimations } from "./hooks/useAnimations"

import About from "./components/About"
import Collection from "./components/Collection"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import NavBar from "./components/NavBar"
import Testimony from "./components/Testimony"

function App() {

  useAnimations()

  return (
    <div>
      <NavBar />
      <Hero />
      <Collection />
      <About />
      <Testimony />
      <Footer />
    </div>
  )
}

export default App
