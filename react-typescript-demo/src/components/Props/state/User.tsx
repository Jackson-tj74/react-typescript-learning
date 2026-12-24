import { useState } from "react"

type AuthUser={
    Name:string,
    Email:string
}
function User() {
const [user,setUser]=useState<AuthUser |null>(null)

function handleLoggedIn(){
    setUser({
        Name:"jackson",
        Email:"Jackson@gmail.com"
    })
}
function handleLoggedOut(){
    setUser(null)
}

  return (
    <div>

        <button onClick={handleLoggedIn}>Login</button>
        <button onClick={handleLoggedOut}>Logout</button>
        <div>{user ?(
           <>
            <h2>User name is {user?.Name}</h2>
            <h2>User email is {user?.Email}</h2>
           </>
        ):(
           <h2>User is logged out</h2> 
        )}</div>        
    </div>
  )
}

export default User