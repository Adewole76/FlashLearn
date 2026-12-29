import StatCard from "../components/StatCard";
import {userStats} from "../assets/mockdata"
const Stats = () => {
    return (
      <section className='stat-cards-section'>
         {userStats.map(stat => {
          return <StatCard
          key={stat.statId}
          name = {stat.statName}
          detail = {stat.statDetail}
          />
         })}
      </section>
    )
}
export default Stats