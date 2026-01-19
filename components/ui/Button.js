function Button ({name, handleClick}) {

    return (
        <button
          onClick={handleClick}
          className="w-full border-2 border-accent/50 py-3 rounded-full text-accent font-bold font-body  hover:bg-accent/10 hover:text-primary transition-all uppercase tracking-widest mt-2 cursor-pointer duration-300 hover:shadow-lg hover:-translate-y-1 active:scale-95"
        >
          {name}
        </button>
    )
}

export default Button;