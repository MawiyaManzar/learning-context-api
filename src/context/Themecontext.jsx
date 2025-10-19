import React from 'react'

import { createContext,useState } from 'react'

export const themeDataContext = createContext()

const Themecontext = (props) => {
    const [theme, settheme] = useState('light')
  return (

    <div>
        <themeDataContext.Provider value={[theme,settheme,'mawiya']}>
            {props.children}
        </themeDataContext.Provider>
    </div>
  )
}

export default Themecontext