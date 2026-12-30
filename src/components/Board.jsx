import DeckSearch from '../components/DeckSearch';
import Summary from '../components/Summary';
const Board = ({Decks, userStats}) => {
    return(
      <section className="info-Board">
        <DeckSearch Decks={Decks} />
        <Summary Decks={Decks} userStats={userStats}/>
      </section>
    )
}
export default Board