import { useState, useEffect } from 'react'
import Options from './componets/Options';
import GenerateCards from './componets/GenerateCards'

function App() {
  const BASE_URL = 'https://pokeapi.co/api/v2/pokemon/';

  const [pokemonsList, setPokemonsList] = useState([]);
  const [currentDifficult, setDifficult] = useState(0);
  const [maximumScore, setMaximumScore] = useState({
    'easy': 0,
    'medium': 0,
    'hard': 0
  });

  

  useEffect(() => {
    async function fetchPokemon(id) {
      try {
        const response = await fetch(`${BASE_URL}${id}`);
        const info = await response.json();
        console.log(info);
        setPokemonsList((prevPokemonList) => [...prevPokemonList, info])
      } catch (error) {
        console.error(error);
      }
    };

    async function fetchAllPokemon(){
      for (let i = 1; i <= 25; i++){
        fetchPokemon(i);
      }
    }


    fetchAllPokemon();
  }, []);
  
 
  function handleChangeDifficult(e){
    if (e.target.id === 'easy'){
      setDifficult(3);
    }
    else if (e.target.id === 'medium'){
      setDifficult(5);
    }
    else if (e.target.id === 'hard'){
      setDifficult(8);
    }
  }

  function handleScores(newScore, dificult){
    if (newScore > maximumScore[dificult]){
      const s = {
        ...maximumScore,
        [dificult]: newScore
      };
      setMaximumScore(s);
    }
  }

  const showOptions = currentDifficult === 0 ? <Options handleClick={handleChangeDifficult} /> : 
      <GenerateCards numberOfCards={currentDifficult} handleScores={handleScores} maximumScore={maximumScore} cardsList={pokemonsList}/>;
  const showLoading = (<h1>LOADING...</h1>);
  return (
    <div className="min-h-screen main-container flex flex-col items-center bg-linear-to-b from-green-100 to-yellow-500 mx-auto">
      <h1>Memory Card</h1>
      {!pokemonsList ? showLoading : showOptions} 
    </div>
  )
  
}

export default App;