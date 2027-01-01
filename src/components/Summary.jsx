import Stats from '../components/stats';
import '../styles/Summary.css';
import DeckProgress from "../components/deckProgresses";
import { mockRecent } from "../assets/mockdata";
import RecentlyViewedDeck from "../components/RecentlyViewedDeck"
const Summary = ({Decks, userStats, Cards, cardsSetter}) => {
    return(
        <section>
            <h4>Summary</h4>
            <Stats 
            Cards = {Cards}
            cardsSetter = {cardsSetter}
            userStats={userStats}/>
            <section className="deck-summary-list">
              <h4>Mastery by Deck</h4>
                {Decks.length > 0?<ul>
                  {Decks.map(item => {
                    return <DeckProgress 
                    key = {item.id}
                    name = {item.DeckName}
                    TotalCards = {item.TotalCards}
                    KnownCards = {item.KnownCards}
                    />
                  })}</ul>:<div className="progresses-empty-state">
                    <p className="head-text">No Progress to show yet</p>
                    <p>Each decks progress appears here once you've created a deck and started studying it</p>
                    </div>}
            </section>
            <footer className="recently-studied-card">
              {mockRecent.map(item =>{
                return <RecentlyViewedDeck 
                key={item.id}
                name={item.DeckName}
                TotalCards = {item.TotalCards}
                KnownCards = {item.KnownCards}
                />
              })}
            </footer>
        </section>
    )
}
export default Summary