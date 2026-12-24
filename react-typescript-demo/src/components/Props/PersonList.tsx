

type PersonListProps={
    names:{
 
        firstName:string ,
        lastName:String
  
    }[]
}
function PersonList(props:PersonListProps) {
  return (
    <div>

     <div>
        {props.names.map(name =>{
            return(
                <h2 key={name.firstName}>{name.firstName}{name.lastName}</h2>
            )
        })}
     </div>
    
    </div>
  )
}

export default PersonList