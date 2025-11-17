function PokemonCard(props){
    return (
    
            <img id={props.id} src={props.sprites.front_default} alt={props.name} onClick={props.onClick}
                className="size-50 object-fill mask-radial-at-center mask-radial-from-center-60% mask-radial-to-80%
                border-amber-600" 
            />
            
    )
}

export default PokemonCard;