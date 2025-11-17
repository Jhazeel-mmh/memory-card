function Button({children, onClick, id}){
    return (
        <button id={id} type="button" onClick={onClick} className="text-2xl border-2 border-solid border-neutral-100 p-2 rounded-sm bg-emerald-600 hover:scale-110 transition-transform">
            {children}
        </button>
    )
}

export default Button;