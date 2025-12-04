import {features} from "../../mock/data-arrays"
import Feature from "./Feature"

const Features = () => {
  return (
    <div>
      {features.map(({id,title,description}) => (
        <Feature key={id} title={title} description={description}/>
      ))}
    </div>
  )
}

export default Features
