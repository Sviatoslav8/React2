const Member = (props) => {
  return (
    <div className="container-members">
      <p>{props.name}</p>
      <p>{props.role}</p>
      <img src="" alt={props.avatar} />
      {props.skills.map((el,index) =>(
        <p key={index}>{el}</p>
      ))}
    </div>
  )
}

export default Member
