import Member from "./Member"
import "../style/Team.css"

const Team = (props) => {
  return (
    <section className="team-container" style={{backgroundColor: props.color}}>
      <h3 className="title-team">{props.name}</h3>
      <p className="description-team">{props.description}</p>
      <div className="container-member">
            {props.members.map(member => (
            <Member
                key={member.id}
                name={member.name}
                role={member.role}
                avatar={member.avatar}
                skills={member.skills}
            />
            ))}
      </div>
    </section>
  )
}

export default Team
