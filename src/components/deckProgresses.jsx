const DeckProgress = ({name, TotalCards, KnownCards}) => {
    return (
        <li>
            <p>{name}</p> 
            <div className="decks-progress-bar">
                <div style={{width:`${(KnownCards / TotalCards)*100}%`}} class="decks-progress"></div>
            </div>
             <p>{Math.round((KnownCards / TotalCards)*100)}%</p>
        </li>
    )
}
export default DeckProgress