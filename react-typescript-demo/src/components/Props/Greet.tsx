

type GreetProps={
  name:String,
  messageCount?: number,
  isLoggedIn: boolean
}

function Greet(props: GreetProps) {
const {messageCount = 0}= props
  return (
    <div>
    <div>{props.isLoggedIn ? `Wellcome ${props.name}! have 
    ${messageCount} unreade messages 
    user isLoggedIn is equal ` :`wellcome guest`}</div>

    
    
    </div>
   
  )
}

export default Greet