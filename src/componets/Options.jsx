
function Options({handleClick}){
    return ( 
        <div className="options">
            <button id='easy' type="button" onClick={handleClick }>Easy</button>
            <button id='medium' type="button" onClick={handleClick}>Medium</button>
            <button id='hard' type="button" onClick={handleClick}>Hard</button>
        </div>
  )
}

export default Options;