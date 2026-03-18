export const GameHeader = ({ score, moves, onReset }) => {
    return <div className="game-header">
        <h1>Memory Card Game</h1>
        <div className="stats">
            {/* this item will be used to show the score */}
            <div className="state-item">
                <span className="stat-label">Score:</span> {" "}
                <span className="stat-value">{score} </span>
            </div> 
            {/* this item will be used to show the moves */}
            <div className="state-item">
                <span className="stat-label">Moves:</span> {" "}
                <span className="stat-value">{moves}</span>
            </div>
        </div>
        <button className="reset-btn" onClick={onReset}>New Game</button>
    </div>
}
