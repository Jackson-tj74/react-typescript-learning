

type GreetProps={
  name:String,
  messageCount: number
}

function Greet(props: GreetProps) {
  return (
    <div>Wellcome {props.name}! have {props.messageCount} unreade messages</div>
  )
}

export default Greet