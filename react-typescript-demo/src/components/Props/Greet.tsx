import Person from "./Person"


type GreetProps={
  name:String,
  messageCount: number,
  isLoggedIn: boolean
}

function Greet(props: GreetProps) {

 const personName ={
  firstName:"Tuyikunde",
  lastName:"Jackson"
 }

 if(personName.firstName === personName.lastName){
   return "First name must not be the same to lastName"
 }
  return (
    <div>
    <div>{props.isLoggedIn ? `Wellcome ${props.name}! have 
    ${props.messageCount} unreade messages 
    user isLoggedIn is equal ` :`wellcome guest`}</div>

    <Person name={personName}/>
    
    </div>
   
  )
}

export default Greet