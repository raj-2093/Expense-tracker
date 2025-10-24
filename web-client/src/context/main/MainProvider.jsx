import React, { createContext, useContext, useState } from 'react'

const MainContext = createContext(null);

export const useMain = () => useContext(MainContext); 

export default function MainProvider({children}) {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const toggleDrawer = () => {
      setIsDrawerOpen(state => !state);
    }

  return (
    <MainContext.Provider value={{
        toggleDrawer, isDrawerOpen
    }}>
      {children}
    </MainContext.Provider>
  )
}
