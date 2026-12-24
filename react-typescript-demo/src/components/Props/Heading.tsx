

type headingString ={
    children:string
}
function Heading(props:headingString) {
  return (
    <div>{props.children}</div>
  )
}

export default Heading