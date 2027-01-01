import './App.css'
import { Routes, Route } from "react-router"
import { useState } from 'react'; 
import Dashboard from './pages/Dashboard';
import CreateDecks from './pages/CreateDecks';
import Navigation from './components/Navbar';

function App() {
   const [Decks, setDecks] = useState([]);
  const [Cards, setCards] = useState([]);
  const [userStats, setUserStats] = useState([ 
    {
          statId: 1,
          statName: 'Overall mastery',
          statDetail: Cards.length ? Cards.filter(card => card.IsKnown === true).length / Cards.length * 100 : 0
      },
      {
          statId: 2,
          statName: 'Decks',
          statDetail: Decks.length
      },
      {
          statId: 3,
          statName: 'Total Cards',
          statDetail: Cards.length
      },
      {
          statId: 4,
          statName: 'Cards to Review',
          statDetail:Cards.filter(card => card.IsKnown !== true).length
      }])

    const updateStatDetail = (id, newDetail) => {
    setUserStats((prevStats) =>
      prevStats.map((stat) =>
        stat.statId === id ? { ...stat, statDetail: newDetail } : stat
      )
    );
  };
  return (
    <>
    <Navigation />
    <Routes>
     <Route path="/" element={<Dashboard 
     Decks={Decks} 
     deckSetter={setDecks}
     userStats={userStats}
     userSetter = {setUserStats}
     updateStat = {updateStatDetail}
     Cards ={Cards}
     cardsSetter={setCards}
     />}/>
     <Route path="/createDecks" element={<CreateDecks 
     Decks ={Decks} 
     deckSetter={setDecks} 
     updateStat = {updateStatDetail}
     userStats={userStats}
     userSetter = {setUserStats}
     Cards ={Cards}
     cardsSetter={setCards}/> }/>
     </Routes>
    </>
  )
}

export default App
