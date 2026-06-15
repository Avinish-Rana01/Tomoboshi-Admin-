import { useState } from 'react'
import Map from './features/map/Map'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Map/>
    </>
  )
}

export default App
