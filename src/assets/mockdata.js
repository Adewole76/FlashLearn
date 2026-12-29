export const Decks = [
  

]
export const Cards = [
    {
     cardId: 22,
     DeckId: 223,
     FrontOfCard: 'bullet',
     BackOfCard: 'bully',
     IsKnown: false
    },

    {
     cardId: 21,
     DeckId: 225,
     FrontOfCard: 'gown',
     BackOfCard: 'gon',
     IsKnown: false
    },
      {
     cardId: 27,
     DeckId: 229,
     FrontOfCard: 'toilet',
     BackOfCard: 'toile',
     IsKnown: false
    },
      {
     cardId: 34,
     DeckId: 203,
     FrontOfCard: 'bullet',
     BackOfCard: 'bully',
     IsKnown: false
    },
      {
     cardId: 25,
     DeckId: 29,
     FrontOfCard: 'bullet',
     BackOfCard: 'bully',
     IsKnown: false
    },
      {
     cardId: 44,
     DeckId: 45,
     FrontOfCard: 'bullet',
     BackOfCard: 'bully',
     IsKnown: false
    },
      {
     cardId: 33,
     DeckId: 44,
     FrontOfCard: 'bullet',
     BackOfCard: 'bully',
     IsKnown: false
    }
]

export const userStats = [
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
    }
]

export const mockRecent = [
    {
        id: 223,
        DeckName: 'Deck 1',
        TotalCards: 53,
        KnownCards: 45
    }
]
