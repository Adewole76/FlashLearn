import CardDescription from './CardDescription'; 
import { useState, useEffect } from 'react';
const AddCard = ({Cards, cardsSetter, deckid}) => {
    const [inputCardFront, setCardFront] = useState('')
    const [inputCardBack, setCardBack] = useState('')
        const createCardId = () => {
        const uniqueCardId = crypto.randomUUID();
        return uniqueCardId
    }   
     const createNewCards = (frontOfCard, backOfCard) => {
            const newCardObject = {
              DeckId: deckid, 
              cardId: createCardId(),
              FrontOfCard: frontOfCard,
              BackOfCard: backOfCard,
              IsKnown: false
            }
            const updatedCardsArray = [newCardObject, ...Cards]
            cardsSetter(updatedCardsArray)
        }
        useEffect(()=> {
            console.log(Cards)
        },[Cards])
    return <section>
        <h3>Add Card</h3>
        <form>
            <label>
                Front
                <textarea placeholder="what do you to remember?" name='front of card' onChange={(e)=>setCardFront(e.target.value)} value={inputCardFront}></textarea>
            </label>
            <label>
                Back
                <textarea placeholder="write the answer here" name='back of card' onChange={(e) => setCardBack(e.target.value)} value={inputCardBack}></textarea>
            </label>
            <footer className="add-class-footer">
                <p>Both sides are required</p>
                <button className="add-card-btn" type="button" onClick={() => createNewCards(inputCardFront, inputCardBack)}>Add Card</button>
            </footer>
        </form>
        <section>
            <h4>Cards in this deck</h4>
          <section>
            <ul>

            </ul>
            </section>
        </section>
    </section>
}
export default AddCard