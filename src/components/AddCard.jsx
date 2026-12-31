import CardDescription from './CardDescription'; 
import { useState, useEffect } from 'react';
const AddCard = ({Cards, cardsSetter, deckid, updateStat}) => {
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
            cardsSetter(updatedCardsArray);
            updateStat(3, updatedCardsArray.length);
        }
        useEffect(()=> {
            console.log(Cards)
        },[Cards])
    return <section>
      
        <form className="add-card-form">
              <h3>Add card</h3>
            <section class="card-inputs-section">  
            <label>
                Front
                <textarea placeholder="what do you to remember?" name='front of card' onChange={(e)=>setCardFront(e.target.value)} value={inputCardFront}></textarea>
            </label>

            <label>
                Back
                <textarea placeholder="write the answer here" name='back of card' onChange={(e) => setCardBack(e.target.value)} value={inputCardBack}></textarea>
            </label>
            </section>
            <footer className="add-class-footer">
                <p>Both sides are required</p>
                <button className="add-card-btn" type="button" onClick={() => createNewCards(inputCardFront, inputCardBack)}>Add Card</button>
            </footer>
        </form>
        <section>
            <h4>Cards in this deck</h4>
          <section className="card-list-section">
            <ul>

            </ul>
            </section>
        </section>
    </section>
}
export default AddCard