import { useCallback, useMemo, useState } from "react";
import useImageData from "../utils/useFetchPhotos.";
import Image from "./Image";
import Shimmer from "./Shimmer";
import Error from "./Error";

const ImageGallary=()=>{
    
 const {images,error,loading,reFetch,favorites,dispatch}=useImageData();
    
    const [searchImages,setSearchImages]=useState("");

     const filteredImages=useMemo(()=>{ 
      if(!images){
        return;
      }
      return images.filter((image)=>image?.author.toLowerCase().includes(searchImages.toLowerCase()))
    },[searchImages,images]);

    const handleSearch=useCallback((e)=>{setSearchImages(e.target.value)},[]);

    if (loading) return <Shimmer />;

    if(error) return <Error error={error} reFetch={reFetch}/>

   

    return (
        <div>
            <div className="flex items-center justify-center w-full py-10">

              <div className="border-2 border-gray-300 flex w-96 rounded-lg shadow-lg overflow-hidden">
                  <input type="text" placeholder="Find images by author…" className="grow px-4 py-2 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-green-500" value={searchImages} onChange={handleSearch}/>
                
              </div>
              </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mx-auto justify-items-center">
            {filteredImages.map((image)=>{
            return <Image 
                          key={image.id}
                          image={image}
                          isFav={favorites.includes(image.id)}
                          dispatch={dispatch}
                    />
            })}
            </div>
        </div>
        
        
          )
}

export default ImageGallary;