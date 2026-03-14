
export const initialState = {
    data: JSON.parse(localStorage.getItem("fav_list")) || [],
    length: (JSON.parse(localStorage.getItem("fav_list")) || []).length,
};

export const reducers = (state, action) => {
    let newData = state.data;

    if (action.type === "ADD_IMAGE") {
        
        if (!state.data.includes(action.payLoad)) {
            newData = [...state.data, action.payLoad];
        }
    }

    if (action.type === "REMOVE_ITEM") {
        newData = state.data.filter((id) => id !== action.payLoad);
    }

   
    localStorage.setItem("fav_list", JSON.stringify(newData));

    return {
        data: newData,
        length: newData.length,
    };
};