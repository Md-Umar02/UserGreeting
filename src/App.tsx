import { useState } from 'react'
import UserContext from './UserContext';
import Layout from './Layout';

function App() {
  const [user, setUser] = useState("Alex");

  return(
    <>
      <UserContext.Provider value={user}>
        <h1>{user}</h1>
        <Layout />
      </UserContext.Provider>
    </>
  )
}

export default App
