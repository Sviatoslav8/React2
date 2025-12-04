import {teams} from "../../mock/data-arrays"
import "../style/List.css"
import Team from "./Team"

const TeamList = () => {
  return (
    <main className="team-list-container">
      {teams.map(team => (
        <Team
            key={team.id}
            name={team.name}
            description={team.description}
            color={team.color}
            members={team.members}
        >
        </Team>
        ))}
    </main>
  )
}

export default TeamList
