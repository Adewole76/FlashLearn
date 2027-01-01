import DeckCard from '../components/deckCard'
import '../styles/DeckSearch.css';
const DeckSearch = ({Decks}) => {
    return(
        <aside>
        <section>
        <h4>Your decks</h4>
        <p></p>
        </section>
        <input className="deck-search-input" placeholder="Search decks" name="" />
        {Decks.length > 0 ? Decks.map(deck => {
          return <DeckCard 
          key = {deck.id}
          name = {deck.DeckName}
          TotalCards = {deck.TotalCards}
          Knowncards = {deck.KnownCards}
          margins = {Decks.indexOf(deck) === Decks.length - 1 ? 0 : '12px'}
          />
        }):<div className="deckSearch-empty-state">
            <img className="no-decks-img" src="/empty-folder.png" alt="no-decks-icon"></img>
            <p class="head-text">No Decks yet</p>
            <p>A deck is a set of cards on one topic. Make your first one and it will show up here</p>
            <button>Create your first deck</button>
        </div>}
        </aside>
    )
}
export default DeckSearch