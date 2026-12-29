import { useState } from 'react';
const DeckDetails = ({Decks}) =>{
    const [DeckName, setDeckName] = useState('');
    const [Description, setDescription] = useState('');
    console.log(Decks);
    return <aside>
     <h2>Deck Details</h2>
     <form>
        <label>
            Deck Name
            <input placeholder="Name your Deck" name="deckName" onChange={(e)=>setDeckName(e.target.value)} value={DeckName} />
        </label>
         <label>
            Desription
            <textarea placeholder="what is this deck about?" name="description" onChange={(e)=> setDescription(e.target.value)} value={Description} />
        </label>
        <hr></hr>
        <p className="form-instructions">placeholder text</p>
        <button className="save-deck-btn">Save Deck</button>
        <button className="cancel-btn">Cancel</button>
     </form>
    </aside>
}
export default DeckDetails