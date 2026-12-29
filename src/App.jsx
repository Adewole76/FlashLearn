import './App.css'
import { Routes, Route } from "react-router"
import { useState } from 'react'; 
import Dashboard from './pages/Dashboard';
import CreateDecks from './pages/CreateDecks';
import Navigation from './components/Navbar';

function App() {
   const [Decks, setDecks] = useState([
    {
      id:23,
      DeckName:'React stuff',
      TotalCards:34,
      KnownCards: 23
    }
   ]);
  const [Cards, setCards] = useState([]);
  const [userStats, setUserStats] = useState([ 
    {
          statId: 1,
          statName: 'Overall mastery',
          statDetail: `${Cards.filter(card => card.IsKnown !== false).length / Cards.length * 100}%` 
      },
      {
          statId: 2,
          statName: 'Decks',
          statDetail: `${Decks.length}`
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
    )
  return (
    <>
    <Navigation />
    <Routes>
     <Route path="/" element={<Dashboard 
     Decks={Decks} 
     deckSetter={setDecks}
     userStats={userStats}
     userSetter = {setUserStats}
     Cards ={Cards}
     cardsSetter={setCards}
     />}/>
     <Route path="/createDecks" element={<CreateDecks Decks ={Decks} deckSetter={setDecks} Cards ={Cards}
     cardsSetter={setCards}/> }/>
     </Routes>
    </>
  )
}

export default App
