import DeckDetails from '../components/DeckDetails';
import DeckCardList from '../components/DeckCardList';
import AddCard from '../components/AddCard';
import '../styles/createDecks.css'
const CreateDeck = ({Decks, deckSetter, Cards, cardsSetter})=>{
    return <main>
    <header>
    <h1>Create Deck</h1>
    <p>Name your cards then add the cards you want to study</p>
    </header>
    <section>
        <DeckDetails 
        Decks={Decks} 
        deckSetter={deckSetter}
        Cards = {Cards}
        cardsSetter = {cardsSetter} 
        />
        <section>
        <AddCard  
        Cards = {Cards}
        cardsSetter={cardsSetter}/>
        <DeckCardList />
        </section>
    </section>
    </main>
}
export default CreateDeck