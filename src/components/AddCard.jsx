import CardDescription from './CardDescription'; 
import { useState, useEffect } from 'react';
const AddCard = ({Cards, cardsSetter, uniqueidgenerator}) => {
        const createCardId = () => {
        const uniqueCardId = crypto.randomUUID();
        return uniqueCardId
    }   
     const createNewCards = (frontOfCard, backOfCard) => {
            const newCardObject = {
              DeckId: uniqueidgenerator(), 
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
                <textarea placeholder=""></textarea>
            </label>
            <label>
                Back
                <textarea placeholder="" name='back of card' value={}></textarea>
            </label>
            <footer>
                <p>Both sides are required</p>
                <button>Add Card</button>
            </footer>
        </form>
        <section>
            <h4>Cards in this deck</h4>
            <ul>

            </ul>
        </section>
    </section>
}
export default AddCard