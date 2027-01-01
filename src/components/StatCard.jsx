const StatCard = ({name, detail, Cards}) => {
    return (
        <div style={{backgroundColor:`${name === 'Overall mastery'?'#D8CBB3':'#272725'}`, border:`${name === 'Overall mastery'?'none':'1px solid rgba(216, 203, 179, 0.2)'}`}} className={name === 'Overall mastery'? 'overall-stat':'stat-card'}>
            <p>{name}</p>
            <h5>{name === 'Overall mastery'? `${detail}%`:detail}</h5>
            <p className={name ==='Overall mastery'?`mastery-text`:'hidden'}>{`${Cards.filter(card => card.IsKnown !== false).length} of ${Cards.length} cards known`}</p>
        </div>
    )
}
export default StatCard