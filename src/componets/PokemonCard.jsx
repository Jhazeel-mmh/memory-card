function PokemonCard(props){
    return (
        <div className="pokecard bg-amber-300 size-80" onClick={props.onClick} id={props.id}>
            <img className="size-50 object-fill mask-radial-at-center mask-radial-from-center-60% mask-radial-to-80%" 
            src={props.sprites.front_default} alt={props.name} />
            <h4>{props.name}</h4>
            <p>ID: {props.id}</p>
        </div>
    )
}

export default PokemonCard;