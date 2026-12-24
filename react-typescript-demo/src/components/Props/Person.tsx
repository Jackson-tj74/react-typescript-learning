import type { personProps } from "./Person.types"


function Person(props:personProps) {
  return (
    <div>{props.name.firstName} {props.name.lastName}</div>
  )
}

export default Person