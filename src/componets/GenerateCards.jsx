import { useState } from "react";

function GenerateCards({numberOfCards, handleScores, maximumScore, cardsList}){
    const [currentScore, setCurrentScore] = useState(0);

    const dificult = numberOfCards === 3 ? 'easy' : numberOfCards === 5 ? 'medium' : 'hard';

    return (
        <div className="game">
            <p>Max Score: {maximumScore[dificult]}</p>
            <p>Current Score: {currentScore}</p>
            <h2>Generate Cards</h2>
            <p>Number of cards: {numberOfCards}</p>
            <button type="button" onClick={() => setCurrentScore(currentScore + 1)}></button>
            <button type="button" onClick={handleScores}></button>
        </div>   
    )
}

export default GenerateCards;