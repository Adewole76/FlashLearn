import CardDescription from './CardDescription'; 
import { useState, useEffect } from 'react';
const AddCard = ({Cards, cardsSetter, deckid, updateStat, deckCardsList, noCardsError}) => {
    const [inputCardFront, setCardFront] = useState('')
    const [inputCardBack, setCardBack] = useState('')
    const [CardFrontError, setCardFrontError] = useState(false);
    const [CardBackError, setCardBackError] = useState(false);
    const createCardId = () => {
        const uniqueCardId = crypto.randomUUID();
        return uniqueCardId
    }   
    const particularCards = deckCardsList()
     const createNewCards = (frontOfCard, backOfCard) => {
        if(frontOfCard === '' && backOfCard === ''){
            setCardFrontError(true)
            setCardBackError(true);
        }else if(backOfCard === ''){
           setCardBackError(true);
           setCardFrontError(false);
        }else if(frontOfCard === ''){
            setCardFrontError(true);
            setCardBackError(false);
        }
        else{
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
            setCardBackError(false);
            setCardFrontError(false);
        }
    }
    return <section>
      
        <form className="add-card-form">
              <h3>Add card</h3>
            <section class="card-inputs-section">  
            <label>
                Front
                <textarea placeholder="what do you to remember?" style={{borderColor:!CardFrontError?'rgba(216, 203, 179, 0.2)':'#FF7A6B'}} name='front of card' onChange={(e)=>setCardFront(e.target.value)} value={inputCardFront}></textarea>
            <p style={{display:!CardFrontError?'none':'block'}} className="front error-message"><img src="/exclamation.png" className="error-img" alt="warning-icon"/> Add the front of the card</p>
            </label>

            <label>
                Back
                <textarea placeholder="write the answer here"style={{borderColor:!CardBackError?'rgba(216, 203, 179, 0.2)':'#FF7A6B'}} name='back of card' onChange={(e) => setCardBack(e.target.value)} value={inputCardBack}></textarea>
            <p style={{display:!CardBackError?'none':'block'}} className="back error-message"><img src="/exclamation.png" className="error-img" alt="warning-icon"/> Add the back of the card</p>
            </label>
            </section>
            <footer className="add-class-footer">
                <p>Both sides are required</p>
                <button className="add-card-btn" type="button" onClick={() => createNewCards(inputCardFront, inputCardBack)}>Add Card</button>
            </footer>
        </form>
        <section class="cards-container">
            <h4>Cards in this deck</h4>
          <section className="card-list-section">
           {particularCards.length > 0 ? (
            <ul>
            {particularCards.map((card) => (
                <CardDescription
                key={card.cardId}
                cardID = {card.cardId}
                frontOfCard={card.FrontOfCard}
                backOfCard={card.BackOfCard}
                cardIsknown={card.IsKnown}
                cardSetter = {cardsSetter}
                Cards={Cards}
                />
            ))}
            </ul>
            ) : <div className="empty-decks">
                <img src="/empty-folder.png"/>
                <p class="head-text">No cards yet</p>
                <p>Use the form above to add your first card. It will appear here</p>
                <p style={{display:noCardsError === true?'block':'none'}} className="no-cards error-message"><img src="/exclamation.png" className="error-img" alt="warning-icon"/> Add at least one card before saving</p>
                </div>}
            </section>
        </section>
    </section>
}
export default AddCard