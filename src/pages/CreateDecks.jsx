import DeckDetails from '../components/DeckDetails';
import DeckCardList from '../components/DeckCardList';
import AddCard from '../components/AddCard';
import '../styles/createDecks.css'
const CreateDeck = ()=>{
    return <main>
    <header>
    <h1>Create Deck</h1>
    <p>Name your cards then add the cards you want to study</p>
    </header>
    <section>
        <DeckDetails />
        <section>
        <AddCard />
        <DeckCardList />
        </section>
    </section>
    </main>
}
export default CreateDeck