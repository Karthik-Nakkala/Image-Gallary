

const Error=({error,reFetch})=>{
    return (
         <div className="text-red-500 p-4 border border-red-200 rounded-lg bg-red-50">
      <p>Oops! {error}</p>
      <button 
        onClick={reFetch}
        className="mt-2 text-sm font-bold underline cursor-pointer"
        
      >
        Try Again
      </button>
    </div>
    )
}

export default Error;