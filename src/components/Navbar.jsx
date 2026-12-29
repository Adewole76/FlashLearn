import { Link } from "react-router";
const Navigation =() => {
    return(
        <nav>
            <h1>FlashLearn</h1>
            <ul>
                <li>Dashboard</li>
                <Link to="/createDecks"><li>Create deck</li></Link>
                <li>Study</li>
            </ul>
        </nav>
    )
}
export default Navigation