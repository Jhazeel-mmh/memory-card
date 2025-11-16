import { useEffect, useState} from "react";
import PokemonCard from "./PokemonCard";



function GenerateCards({numberOfCards, handleScores, maximumScore, cardsList, setCardList}){
    const [currentScore, setCurrentScore] = useState(0);
    const [inGameStatus, setInGameStatus] = useState('InGame');
    const [cardsToGenerate, updateCardsToGenerate] = useState([]);
    const dificult = numberOfCards === 3 ? 'easy' : numberOfCards === 5 ? 'medium' : 'hard';
    
    function handleClickOnCard(e){
        const id = e.target.id;
        if (cardsList[id-1].used){
            setInGameStatus('Lose');
            return;
        }

        setCardList(prev => {
            const p = {
                ...prev
            }
            p[id-1].used = true;
            return p;
        });   
    }

    function getNewSetOfCards(){
        let ok = false;
        const currentSet = new Set();
        for (let i = 0; i < 10; i++){ 
            if (!cardsList[i].used) {
                currentSet.add(cardsList[i]);
                ok = true;
            } 
        }
        if (!ok){
            setInGameStatus('Win');
            return;
        }

        while (currentSet.size < numberOfCards){
            const randomIndex = Math.floor(Math.random() * 10);
            currentSet.add(cardsList[randomIndex]);
        }

        updateCardsToGenerate(currentSet);
    }

    useEffect(() => {
        getNewSetOfCards();
    }, [cardsList])
    

    return (
        <div className="game">
            <div className="utlities">
                <p>Max Score: {maximumScore[dificult]}</p>
                <p>Current Score: {currentScore}</p>
                <p>GameStatus: {inGameStatus}</p>
            </div>
            <div className="options-game">
                <button type="button">Home</button>
                <button type="button">Retry</button>
                {cardsToGenerate.size === 0 && <button type="button" onClick={getNewSetOfCards} >Start</button>}
            </div>
            <div className="gameWorkingArea w-full min-h-screen">
              { 
                cardsToGenerate.size === 0 ? getNewSetOfCards() :
                cardsToGenerate.map(el => <PokemonCard {...el} key={el.id} onClick={handleClickOnCard} />)
              }
            </div>
            <button type="button" onClick={() => setCurrentScore(currentScore + 1)}></button>
            <button type="button" onClick={handleScores}></button>
        </div>   
    )
}

export default GenerateCards;