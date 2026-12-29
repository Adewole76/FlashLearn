import DeckDetails from '../components/DeckDetails';
import AddCard from '../components/AddCard';
import '../styles/createDecks.css'
const CreateDeck = ({Decks, deckSetter, Cards, cardsSetter})=>{


      const UniqueIdGenerator = () => {
      const uniqueId = "id" + Math.random().toString(16).slice(2)
      return uniqueId
      }

    return <main>
    <header>
    <h1>Create Deck</h1>
    <p>Name your cards then add the cards you want to study</p>
    </header>
    <section>
        <DeckDetails 
        uniqueidgenerator = {UniqueIdGenerator}
        Decks={Decks} 
        deckSetter={deckSetter}
        Cards = {Cards}
        cardsSetter = {cardsSetter} 
        />
        <section>
        <AddCard 
        uniqueidgenerator = {UniqueIdGenerator} 
        Cards = {Cards}
        cardsSetter={cardsSetter}/>
        </section>
    </section>
    </main>
}
export default CreateDeck