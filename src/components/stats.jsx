import StatCard from "../components/StatCard";
const Stats = ({userStats, Cards, cardsSetter}) => {
  console.log(userStats)
    return (
      <section className='stat-cards-section'>
         {userStats.map(stat => {
          return <StatCard
          Cards={Cards}
          key={stat.statId}
          name = {stat.statName}
          detail = {stat.statDetail}
          />
         })}
      </section>
    )
}
export default Stats