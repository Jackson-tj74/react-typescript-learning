import Button from "./components/Props/Button"
import Container from "./components/Props/Container"
import Greet from "./components/Props/Greet"
import Heading from "./components/Props/Heading"
import Input from "./components/Props/Input"
import Oscar from "./components/Props/Oscar"
import Person from "./components/Props/Person"
import PersonList from "./components/Props/PersonList"
import LoggedIn from "./components/Props/state/LoggedIn"
import User from "./components/Props/state/User"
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
    <Greet name="Jackson"  isLoggedIn={true}/>
    <Person name={personName}/>
    <PersonList names={nameList}/>

    <Status status="Loading"/>
    <Heading >Placeholder text</Heading>
    <Oscar>Oscar goes to the market</Oscar>

    <Button handleClick={(event,id)=>{
      console.log("Button clicked",event,id)
    }} />

    <Input value='' handleChange={event =>console.log(event)
  }/>

  <Container styles={{border:"1 solid white",padding:"1rem"}}/>


  <LoggedIn />
  <User/>

    </>
  )
}

export default App
