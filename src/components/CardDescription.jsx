const CardDescription = ({frontOfCard, backOfCard}) => {
    return <li>
    <p>{frontOfCard}</p>
    <p>{backOfCard}</p>
    <button>Edit</button>
    <button>Delete</button>
    </li>
}
export default CardDescription