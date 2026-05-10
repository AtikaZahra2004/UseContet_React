import React from 'react'
import { createContext } from 'react'
import Context from './Components/Context'
export const UserContext=createContext()

const App = () => {
  const name='atika zahra'
  
  return (
    <div>
      <UserContext.Provider value={name} >
    <Context/>
      </UserContext.Provider>
  
    </div>
  )
}

export default App
