import DeckSearch from '../components/DeckSearch';
import Summary from '../components/Summary';
const Board = ({Decks, userStats, Cards, cardsSetter}) => {
    return(
      <section className="info-Board">
        <DeckSearch Decks={Decks} />
        <Summary 
        Decks={Decks} 
        Cards = {Cards}
        cardsSetter= {cardsSetter}
        userStats={userStats}/>
      </section>
    )
}
export default Board