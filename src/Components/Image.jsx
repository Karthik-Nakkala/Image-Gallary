

const Image=({ image, isFav, dispatch })=>{

   const removeFromFavorites = (id) => {
        dispatch({ type: "REMOVE_ITEM", payLoad: id });
    };

    const addToFavorites = (id) => {
        dispatch({ type: "ADD_IMAGE", payLoad: id });
    };

    return (
        <div >
            <div className="max-w-sm rounded-xl shadow-lg bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img className="w-full h-48 object-cover" src={image?.download_url} alt="image not found"/>

                <div className="flex justify-around">
                
                <div className="p-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-800">{image?.author}</h2>
                </div>

                

                <button onClick={() => {
                    if (isFav) {
                        removeFromFavorites(image.id);
                    } else {
                        addToFavorites(image.id);
                    }
                }}>
                    {isFav ? 
                        <i className="fa-solid fa-heart text-red-600"></i> : 
                        <i className="fa-regular fa-heart text-gray-400"></i>
                    }
                </button>

               
                
                </div>

            </div>
            
        </div>
    )
}

export default Image;