import { useState, useEffect } from 'react'
import Options from './componets/Options';
import GenerateCards from './componets/GenerateCards'
import gtHubLogo from './assets/github.png'

function App() {
  const [pokemonsList, setPokemonsList] = useState([]);
  const [cargandoFetch, setCargandoFetch] = useState(true);
  const [agregandoUsed, setAgregandoUsed] = useState(true);
  const [currentDifficult, setDifficult] = useState(0);
  const [maximumScore, setMaximumScore] = useState({
    'easy': 0,
    'medium': 0,
    'hard': 0
  });

  

  useEffect(() => {
    const BASE_URL = 'https://pokeapi.co/api/v2/pokemon/';
    const pokemonsFetches = [];
    async function fetchPokemon(id) {
      try {
        const response = await fetch(`${BASE_URL}${id}`);
        const info = await response.json();
        return info;
      } catch (error) {
        console.error(error);
        return null;
      }
    };

    function fetchAllPokemon(){
      for (let i = 1; i <= 10; i++){
        pokemonsFetches.push(fetchPokemon(i));        
      }
    }

    
    fetchAllPokemon();
    
    Promise.all(pokemonsFetches).then(results => {
      const validResults = results.filter(info => info !== null);
      setPokemonsList(validResults);
      setCargandoFetch(false);
    }).catch(errors => {
      console.log('Error resolve all promises: ', errors)
    });


  }, []);

  useEffect(() => {
    if (!cargandoFetch && pokemonsList.length > 0){
      console.log("resultados: ", pokemonsList);

      const newPokemonList = pokemonsList.map(el => {
        el.used = false;
        return el;
      });
      if (agregandoUsed){
        setPokemonsList(newPokemonList);
        setAgregandoUsed(false);
      }
      
    }
  }, [cargandoFetch, pokemonsList])
  
 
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

  function resetDificulty(){
    setDifficult(0);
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
      <GenerateCards numberOfCards={currentDifficult} handleScores={handleScores} maximumScore={maximumScore} cardsList={pokemonsList} setCardList={setPokemonsList} goHome={resetDificulty}/>;
  const showLoading = (<h1>LOADING...</h1>);
  return (
    <div className="main-container min-h-screen min-w-full bg-linear-to-b from-green-300 to-yellow-500 mx-auto 
                     flex flex-col items-center justify-center gap-10 text-green-100">
      <header className='flex flex-col sm:flex-row gap-5 items-center wrap'>
        <h1 className='font-black text-8xl text-neutral-100'>Memory Card</h1>
        <a href="https://github.com/Jhazeel-mmh" target="_blank" rel="noopener noreferrer">
          <img className='size-20' src={gtHubLogo} alt="github"/>
        </a>
        
      </header>
      
      {!pokemonsList ? showLoading : showOptions} 
    </div>
  )
  
}

export default App;