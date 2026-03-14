import { useReducer,useState,useEffect } from "react";
import { initialState,reducers } from "./useFavoriteReducers";

const useFetchPhotos=()=>{

  const [images,setImages]=useState(null);
  const [error,setError]=useState(null);
  const [loading,setLoading]=useState(true);


  const [state, dispatch] = useReducer(reducers, initialState);

  const fetchData=async ()=>{
    setError(null);
    setLoading(true);

    try{

      const data=await fetch("https://picsum.photos/v2/list?limit=30")

      if(!data.ok){
        throw new Error(`Error ${data.status}: Failed To Fetch Images`);
      }
    const imageData=await data.json();

    setImages(imageData);
    }catch(err){
      setError(err.message);
    }
    finally{
      setLoading(false);
    }
    
  }

     useEffect(()=>{
     fetchData();
     },[])

     
    return {
        images,
        error,
        loading,
        reFetch: fetchData,
        favorites: state.data, 
        dispatch 
    }

}

export default useFetchPhotos;



