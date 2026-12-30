import StatCard from "../components/StatCard";
const Stats = ({userStats}) => {
  console.log(userStats)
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