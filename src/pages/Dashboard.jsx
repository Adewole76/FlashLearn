import Board from '../components/Board'
const Dashboard = ({Decks, userStats, Cards, cardsSetter}) => {
    return(
        <main>
        <header className="dash-header">
           <section>
            <h2>Dashboard</h2>
            <h3>Pick a deck to study or build a new one</h3>
           </section>
           <button>Create Deck</button>
        </header>
        <Board 
        Decks= {Decks} 
        Cards = {Cards}
        cardSetter = {cardsSetter}
        userStats={userStats}/>
        </main>
    )
}
export default Dashboard