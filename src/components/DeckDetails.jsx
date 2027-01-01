import { useState, useEffect } from 'react';
import { useNavigate } from "react-router";
const DeckDetails = ({Decks, Cards, deckSetter, deckid, cardsSetter, updateStat}) =>{
    const [deckName, setDeckName] = useState('');
    const [description, setDescription] = useState('');
    const [toggleNameError, setNameError] = useState(false);
    const [toggleDescriptionError, setDescriptionError] = useState(false);
    const navigate = useNavigate()
    
    const createNewDeck = ( deckName, description,) => {
      if(deckName === ''){
         setNameError(true)
         setDescriptionError(false)
      }else if(description === ''){
         setDescriptionError(true)
         setNameError(false)
      }else{
      setNameError(false)
      setDescriptionError(false)
      const newDeckObject = {
        id: deckid,
        DeckName: deckName,
        TotalCards: Cards.filter(card => card.DeckId === deckid).length,
        KnownCards: 0,
        Description:description
       }
       const updatedDeckArray = [newDeckObject, ...Decks]
       deckSetter(updatedDeckArray);
       updateStat(2, updatedDeckArray.length)
       navigate("/")
    }
   }
    const placeid ='dddddd'

    const cancelCreateDeck = (id) => {
     if(Decks.some(deck => deck.id === id)){
        navigate("/")
     }else{
        const updatedCards = Cards.filter(card => card.DeckId !== id)
        cardsSetter(updatedCards);
        updateStat(3, updatedCards.length)
        navigate("/")
     }
    }
  
    useEffect(()=> {
        console.log(Decks);
    },[Decks])
    return <aside>
     <h2>Deck details</h2>
     <form class="save-deck-form">
        <label>
            Deck Name
            <input placeholder="Name your Deck" name="deckName" onChange={(e)=>setDeckName(e.target.value)} value={deckName} />
           <p style={{display:!toggleNameError?'none':'block'}} className="name-error error-message"><img src="/exclamation.png" className="error-img" alt="warning-icon"/> Enter a deck name</p>
        </label>
         <label>
            Desription
            <textarea placeholder="what is this deck about?" name="description" onChange={(e)=> setDescription(e.target.value)} value={description} />
           <p style={{display:!toggleDescriptionError?'none':'block'}} className="name-error error-message"><img src="/exclamation.png" className="error-img" alt="warning-icon"/> Enter a deck description</p>
        </label>
        <hr></hr>
        <p className="form-instructions">placeholder text</p>
        <p></p>
        <button type="button" onClick={()=> createNewDeck(deckName, description)} className="save-deck-btn">Save Deck</button>
        <button type="button"onClick={() => cancelCreateDeck(deckid?deckid:placeid)}className="cancel-btn">Cancel</button>
     </form>
    </aside>
}
export default DeckDetails