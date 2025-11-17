import Button from "./Button";

function Options({handleClick}){
    return ( 
        <div className="options flex flex-col sm:flex-row gap-5">
            <Button onClick={handleClick} id='easy' >Easy</Button>
            <Button onClick={handleClick} id='medium'>Medium</Button>
            <Button onClick={handleClick} id='hard'>Hard</Button>
        </div>
  )
}

export default Options;