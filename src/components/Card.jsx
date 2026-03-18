export const Card=({card,onClick})=>{
    return <div className={`card ${card.isFlipped ? "flipped" : ""} ${
        card.isMatched ? "matched" : ""
      }`}>
        <div className="card-front" onClick={()=>onClick(card)}>
            ?
        </div>
        <div className="card-back">
            {card.value}
        </div>
    </div>
}