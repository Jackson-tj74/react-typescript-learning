

type ContainerStyles={
    styles:React.CSSProperties
}
function Container(props:ContainerStyles) {
  return (
    <div style={props.styles}>
        Container
        
    </div>
  )
}

export default Container