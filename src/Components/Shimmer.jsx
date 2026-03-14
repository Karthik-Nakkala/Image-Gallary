


const Shimmer = () => {
  return (
  <div className="flex flex-col items-center justify-center gap-4 p-8">
  <div className="relative group">
    
    <div className="absolute inset-0 rounded-full bg-blue-400/20 blur-xl group-hover:bg-blue-400/30 transition-all duration-700"></div>
    
    
    <div className="relative w-16 h-16">
      
      <div className="absolute inset-0 border-[3px] border-slate-100 rounded-full"></div>
      
      
      <div className="absolute inset-0 border-[3px] border-transparent border-t-blue-600 border-l-blue-400 rounded-full animate-spin shadow-inner"></div>
      
      
      <div className="absolute inset-[35%] bg-gradient-to-tr from-blue-600 to-blue-300 rounded-full shadow-sm animate-pulse"></div>
    </div>
  </div>

  
  <span className="text-sm font-medium text-slate-400 animate-pulse tracking-wide">
    LOADING IMAGES...
  </span>
</div>
  )
}

export default Shimmer

