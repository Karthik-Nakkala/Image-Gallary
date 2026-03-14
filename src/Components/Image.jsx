import { useState } from "react";



const Image=({image})=>{

    const [favorite,setFavorite]=useState(false);

    return (
        <div >
            <div className="max-w-sm rounded-xl shadow-lg bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img className="w-full h-48 object-cover" src={image?.download_url} alt="image not found"/>

                <div className="flex justify-around">
                
                <div className="p-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-800">{image?.author}</h2>
                </div>

                

                

               <button onClick={() => setFavorite(!favorite)}
          className={` hover:scale-110 transition-transform duration-200 ${favorite?'text-red-500':'text-red-300'}`}
>
                     <i className="fa-duotone fa-solid fa-heart"></i>
                     
                </button> 
                
                </div>

            </div>
            
        </div>
    )
}

export default Image;