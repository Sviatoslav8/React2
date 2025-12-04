import "../style/Features.css"

const Feature = ({title,description}) => {
  return (
    <div className="container-feature">
      <h3 className="title-feature">
        {title}
      </h3>
      <p className="description-feature">
        {description}
      </p>
    </div>
  )
}

export default Feature
