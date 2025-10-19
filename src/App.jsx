import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Nav2 from './components/Nav2'
function App() {
  const [count, setCount] = useState(0)
  const [theme, settheme] = useState('light')
   
  return(
    <>
      <Navbar></Navbar>
      <Nav2></Nav2>
    </>
  )
}

export default App
