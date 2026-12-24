import { useState } from "react"




function LoggedIn() {
   const [isLoggedIn,setIsLoggedIn]=useState(false)

    function handleLoggedIn(){
        setIsLoggedIn(true)
    }
     function handleLoggedOut(){
        setIsLoggedIn(false)
    }
  return (
    <div>

        <button onClick={handleLoggedIn}>Login</button>
        <button onClick={handleLoggedOut}>Logout</button>
        <h2>User is {isLoggedIn ? 'logged in'  : 'logged out'}</h2>
    </div>
  )
}

export default LoggedIn