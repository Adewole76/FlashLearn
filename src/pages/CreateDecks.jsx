import DeckDetails from '../components/DeckDetails';
import { useId } from 'react';
import { useState } from 'react';
import AddCard from '../components/AddCard';
import '../styles/createDecks.css'
const CreateDeck = ({Decks, deckSetter, Cards, cardsSetter, userSetter, userStats, updateStat})=>{
    const [noCardsError, setNoCardsError] = useState(false);
    const deckid = useId()
    const deckCardsList = () => {
        const deckCards = Cards.filter(card => card.DeckId === deckid)
        return deckCards
    }
    return <main>
    <header>
    <h1>Create Deck</h1>
    <p>Name your cards then add the cards you want to study</p>
    </header>
    <section className="main-decks-info">
        <DeckDetails 
        deckid = {deckid}
        Decks={Decks} 
        deckSetter={deckSetter}
        noCardsError = {noCardsError}
        setNoCardsError = {setNoCardsError}
        Cards = {Cards}
        updateStat={updateStat}
        userStats={userStats}
        userSetter={userSetter}
        cardsSetter = {cardsSetter} 
        />
        <section className="add-card-section">
        <AddCard 
        deckid = {deckid} 
        updateStat={updateStat}
        noCardsError= {noCardsError}
        setNoCardsError = {setNoCardsError}
        Cards = {Cards}
        deckCardsList = {deckCardsList}
        cardsSetter={cardsSetter}/>
        </section>
    </section>
    </main>
}
export default CreateDeck