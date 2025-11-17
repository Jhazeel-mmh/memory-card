import { useEffect, useState} from "react";
import PokemonCard from "./PokemonCard";
import WinLoseScreen from "./WinLoseScreen";
import Button from "./Button";



function GenerateCards({numberOfCards, handleScores, maximumScore, cardsList, setCardList, goHome}){
    const [currentScore, setCurrentScore] = useState(0);
    const [inGameStatus, setInGameStatus] = useState('InGame');
    const [cardsToGenerate, updateCardsToGenerate] = useState([]);
    const dificult = numberOfCards === 3 ? 'easy' : numberOfCards === 5 ? 'medium' : 'hard';
    
    function handleClickOnCard(e){
        const id = e.target.id;
        console.log(id);
        if (cardsList[id-1].used){
            setInGameStatus('Lose');
            handleScores(currentScore, dificult);
            return;
        }

        setCurrentScore(prev => prev + 1);
        
        setCardList(prev => {
            prev[id-1].used = true;
            console.log('prev: ', prev);
            return prev;
        });
        getNewSetOfCards();
    }

    function resetGame(){
        const resetedList = cardsList.map((elem) => {
            elem.used = false;
            return elem;
        });
        setCardList(resetedList);
        handleScores(currentScore, dificult);
        setCurrentScore(0);
        setInGameStatus('InGame');
        getNewSetOfCards();
        console.log('Reset')
    }

    function getNewSetOfCards(){
        let ok = false;
        const currentSet = new Set();
        for (let i = 0; i < 10; i++){ 
            if (!cardsList[i].used) {
                currentSet.add(cardsList[i]);
                ok = true;
                break;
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
        const finalSet = Array.from(currentSet);
        updateCardsToGenerate(finalSet);
    }
    
    function handleHome(){
        goHome();
        resetGame();
    }
    
    useEffect(() => getNewSetOfCards(), []);

    return (
        <div className="game p-10 min-h-screen sm:min-h-[50vh] 
                     bg-linear-to-t from-emerald-600 to-emerald-300 
                     flex flex-col gap-8 items-center 
                     border-neutral-200 border-4 rounded-2xl border-solid">
            <div className="game__header w-full h-auto flex flex-col sm:flex-row gap-5 sm:gap-40 items-center justify-center shrink-0">
                <div className="utlities flex flex-col sm:flex-row gap-3 flex-wrap">
                    <p className="text-lg border-2 border-solid border-neutral-100 p-2 rounded-sm bg-emerald-600 hover:scale-110 transition-transform"><span className="text-bold text-2xl">Max Score</span>:   {maximumScore[dificult]}</p>
                    <p className="text-lg border-2 border-solid border-neutral-100 p-2 rounded-sm bg-emerald-600 hover:scale-110 transition-transform"><span className="text-bold text-2xl">Current Score</span>:   {currentScore}</p>

                </div>
                <div className="options-game flex flex-col sm:flex-row gap-3 flex-wrap grow text-2xl tex-extrabold">
                    <Button onClick={handleHome}>Home</Button>
                    <Button onClick={resetGame}>Retry</Button>
                </div>
            </div>
            { inGameStatus === 'InGame' ?
                <div className="gameWorkingArea w-full h-auto flex flex-wrap gap-3.5 justify-center items-center grow overflow-y-auto">
                    { 
                        cardsToGenerate.map(el => <PokemonCard {...el} key={el.id} onClick={handleClickOnCard} />)
                    }
                </div>
                : <WinLoseScreen msg={inGameStatus} />
             }
            
        </div>   
    )
}

export default GenerateCards;