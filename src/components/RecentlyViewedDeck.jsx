const RecentlyViewedDeck = ({name, TotalCards, KnownCards}) => {
  return(
    <div>
    <section>
     <p>Continue where you left of</p>
     <h6>{name}</h6>
     <p>{TotalCards - KnownCards} cards left to review</p>
     </section>
     <button>Resume Studying</button>
    </div>
  )
}
export default RecentlyViewedDeck