function WinLoseScreen({msg}){
    return (
        <>
            <h1 className="text-black text-4xl sm:text-8xl text-neutral-100 font-mono">You {msg}!!!</h1>
            <h2 className="text-black text-2xl sm:text-6xl text-neutral-100 font-mono">Try Again</h2>
        </>
    )
}

export default WinLoseScreen;