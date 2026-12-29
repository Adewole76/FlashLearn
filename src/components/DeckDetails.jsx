import { useState, useEffect } from 'react';
const DeckDetails = ({Decks, Cards, deckSetter,cardsSetter}) =>{
    const [deckName, setDeckName] = useState('');
    const [description, setDescription] = useState('');
    const UniqueIdGenerator = () => {
      const uniqueId = "id" + Math.random().toString(16).slice(2)
      return uniqueId
    }
    const deckid = UniqueIdGenerator()
    
    const handleSubmit = ( deckName, description, totalCards, knownCards) => {
       const newDeckObject = {
        id: deckid,
        DeckName: deckName,
        TotalCards: totalCards,
        KnownCards: knownCards,
        Description:description
       }
       const updatedDeckArray = [newDeckObject, ...Decks]
       deckSetter(updatedDeckArray);
    }
    useEffect(()=> {
        console.log(Decks)
    },[Decks])
    return <aside>
     <h2>Deck Details</h2>
     <form>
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
        <button type="button" onClick={()=> handleSubmit(deckName, description, 45, 56)} className="save-deck-btn">Save Deck</button>
        <button className="cancel-btn">Cancel</button>
     </form>
    </aside>
}
export default DeckDetails