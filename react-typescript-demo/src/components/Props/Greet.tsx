

type GreetProps={
  name:String
}

function Greet(props: GreetProps) {
  return (
    <div>Wellcome {props.name}! have 10 unreade messages</div>
  )
}

export default Greet