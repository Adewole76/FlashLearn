import DeckSearch from '../components/DeckSearch';
import Summary from '../components/Summary';
const Board = ({Decks}) => {
    return(
      <section className="info-Board">
        <DeckSearch Decks={Decks} />
        <Summary Decks={Decks}/>
      </section>
    )
}
export default Board