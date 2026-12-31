import { useState, useEffect } from 'react';
import { useNavigate } from "react-router";
const DeckDetails = ({Decks, Cards, deckSetter, deckid, userSetter}) =>{
    const [deckName, setDeckName] = useState('');
    const [description, setDescription] = useState('');
    
    const navigate = useNavigate()
    
    const createNewDeck = ( deckName, description, totalCards, knownCards) => {
       const newDeckObject = {
        id: deckid,
        DeckName: deckName,
        TotalCards: totalCards,
        KnownCards: knownCards,
        Description:description
       }
       const updatedDeckArray = [newDeckObject, ...Decks]
       deckSetter(updatedDeckArray);
       const updatedUserStats = [ 
    {
          statId: 1,
          statName: 'Overall mastery',
          statDetail: `${Cards.filter(card => card.IsKnown !== false).length / Cards.length * 100}%` 
      },
      {
          statId: 2,
          statName: 'Decks',
          statDetail: Decks.length
      },
      {
          statId: 3,
          statName: 'Total Cards',
          statDetail: `${Cards.length}`
      },
      {
          statId: 4,
          statName: 'Cards to Review',
          statDetail:`${Cards.filter(card => card.IsKnown !== false).length}`
      }]
       userSetter(updatedUserStats);
       navigate("/")
    }

  
    useEffect(()=> {
        console.log(Decks.length);
    },[Decks])
    return <aside>
     <h2>Deck details</h2>
     <form class="save-deck-form">
        <label>
            Deck Name
            <input placeholder="Name your Deck" name="deckName" onChange={(e)=>setDeckName(e.target.value)} value={deckName} />
        </label>
         <label>
            Desription
            <textarea placeholder="what is this deck about?" name="description" onChange={(e)=> setDescription(e.target.value)} value={description} />
        </label>
        <hr></hr>
        <p className="form-instructions">placeholder text</p>
        <button type="button" onClick={()=> createNewDeck(deckName, description, 45, 36)} className="save-deck-btn">Save Deck</button>
        <button className="cancel-btn">Cancel</button>
     </form>
    </aside>
}
export default DeckDetails