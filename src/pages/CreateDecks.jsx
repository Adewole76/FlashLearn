import DeckDetails from '../components/DeckDetails';
import {useId} from 'react';
import AddCard from '../components/AddCard';
import '../styles/createDecks.css'
const CreateDeck = ({Decks, deckSetter, Cards, cardsSetter})=>{


    const deckid = useId()
    return <main>
    <header>
    <h1>Create Deck</h1>
    <p>Name your cards then add the cards you want to study</p>
    </header>
    <section>
        <DeckDetails 
        deckid = {deckid}
        Decks={Decks} 
        deckSetter={deckSetter}
        Cards = {Cards}
        cardsSetter = {cardsSetter} 
        />
        <section>
        <AddCard 
        deckid = {deckid} 
        Cards = {Cards}
        cardsSetter={cardsSetter}/>
        </section>
    </section>
    </main>
}
export default CreateDeck