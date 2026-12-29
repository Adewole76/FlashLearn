const DeckCard = ({name, TotalCards, Knowncards, margins}) => {
    return(
        <div style={{margin: {margins}}} className="deck-card">
           <h6>{name}</h6>
           <p>{TotalCards} cards &middot; {Knowncards} Known</p>
           <div className="progress-bar">
            <div style={{width: `${(Knowncards / TotalCards)*100}%`}} className="progress"></div>
           </div>
           <section className="deck-card-btn">
            <button className="study-btn">Study</button>
            <button className="Edit-btn clear-btn">Edit</button>
            <button className="Delete-btn clear-btn">Delete</button>
           </section>
        </div>
    )
}
export default DeckCard