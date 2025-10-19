import React, { useContext } from 'react'
import { themeDataContext } from '../context/Themecontext'

const Navbar = () => {

    const data = useContext(themeDataContext)
    console.log(data)
  return (
    <div className={theme}>
        <h2>Amitians</h2>
        
        Navbar
    </div>
  )
}

export default Navbar