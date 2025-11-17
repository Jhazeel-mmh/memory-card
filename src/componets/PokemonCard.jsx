function PokemonCard(props){
    return (
    
            <img id={props.id} src={props.sprites.front_default} alt={props.name} onClick={props.onClick}
                className="size-50 object-fill border-2 border-neutral-100 rounded-sm bg-linear-to-b from-blue-950 via-blue-200 to-blue-600 hover:scale-110 transition-transform" 
            />
            
    )
}

export default PokemonCard;