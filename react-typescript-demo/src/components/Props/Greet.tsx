

type GreetProps={
  name:String,
  messageCount: number,
  isLoggedIn: boolean
}

function Greet(props: GreetProps) {

  return (
    <div>
    <div>{props.isLoggedIn ? `Wellcome ${props.name}! have 
    ${props.messageCount} unreade messages 
    user isLoggedIn is equal ` :`wellcome guest`}</div>

    
    
    </div>
   
  )
}

export default Greet