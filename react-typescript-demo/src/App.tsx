import Greet from "./components/Props/Greet"
import Person from "./components/Props/Person"


function App() {

  
 const personName ={
  firstName:"Tuyikunde",
  lastName:"Jackson"
 }

 if(personName.firstName === personName.lastName){
   return "First name must not be the same to last"
 }

  return (
    <>
    <Greet name="Jackson" messageCount={10} isLoggedIn={true}/>
    <Person name={personName}/>
    
    </>
  )
}

export default App
