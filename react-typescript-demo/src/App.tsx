import Greet from "./components/Props/Greet"
import Person from "./components/Props/Person"
import PersonList from "./components/Props/PersonList"
import Status from "./components/Props/Status"


function App() {

  
 const personName ={
  firstName:"Tuyikunde",
  lastName:"Jackson"
 }

 if(personName.firstName === personName.lastName){
   return "First name must not be the same to last"
 }

 const nameList = [
        {firstName:"Gakara",lastName:"Karangwa"},{firstName:"Iranzi", lastName:"Irakoze"},{firstName:"Ndagijimana", lastName:"Belitte"},{firstName:"Iransubije", lastName:"Deliph"},{firstName:"Irakoze", lastName:"Seriuex"},{firstName:"Gakondo",lastName:"Oscar"},{firstName:"Kagiraneza",  lastName:"Thierry"},{firstName:"Ntwari", lastName:"David"},
 ]

  return (
    <>
    <Greet name="Jackson" messageCount={10} isLoggedIn={true}/>
    <Person name={personName}/>
    <PersonList names={nameList}/>

    <Status status="Loading"/>
    
    </>
  )
}

export default App
