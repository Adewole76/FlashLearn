const CardDescription = ({ cardID, frontOfCard, Cards, cardSetter, backOfCard}) => {
    return <li>
    <p>{frontOfCard}</p>
    <p>{backOfCard}</p>
    <button>Edit</button>
    <button onClick={() => {cardSetter(Cards.filter(card => card.cardId !== cardID))}}>Delete</button>
    </li>
}
export default CardDescription