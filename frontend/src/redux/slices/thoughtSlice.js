import { createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import * as api from "../../utils/api";

// Async Thunk :
//  createAsyncThunk => it returns "PROMISE" 
export const getThoughts = createAsyncThunk(
    "thoughts/getThoughts",
    async(params, { rejectWithValue }) => {
        try{
             const response = await api.fetchThoughts(params);
            return response.data;
        }catch(error){
            return rejectWithValue(error.respose.data);
        }
    }
);

//NEW CreateThought ku ipa Async Thunk eludhuree :
export const createThought = createAsyncThunk(
    "thoughts/createThought",
    async(payload , { rejectWithValue }) => {
        try{
            const response = await api.createThought(payload);
            return response.data;
        }catch(error){
            return rejectWithValue(error.response.data);
        }
    }
)

export const updateExistingThought = createAsyncThunk(
   "thoughts/updateThought",
   async({id, thoughtData} , {rejectWithValue}) => {
    try{
        const response = await api.updateThought(id , thoughtData);
        return response.data;
    }catch(error){
        return rejectWithValue(error.response.data)
    }
   }
)




// Remove Thought ku Async Thunk eludhuree :
export const removeThought = createAsyncThunk(
    "thoughts/deleteThought",
    async(id, { rejectWithValue }) => {
        try{
            await api.deleteThought(id);
            return id;
        }catch(error){
            return rejectWithValue(error.response.data);
        }
    }
)

export const toggleThoughtFavorite = createAsyncThunk(
    "thoughts/toggleFavorite",
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.toggleFavorite(id);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.respose.data);
        }
    }
)

export const getFavoriteThoughts = createAsyncThunk(
    "thoughts/getFavorite",
    async(_, { rejectWithValue }) => {
        try{
            const response = await api.fetchFavorites();
            return response.data;
        }catch(error){
            return rejectWithValue(error.response.data);    
        }
    }
)

export const getThoughtStats = createAsyncThunk(
    "thought/getStats",
        // _ => idhu edhuku poduranga na epavum Thunk Create panum bodhu 2 paramters kudukanum 1st enaku edhum kuduka illa so empty kaga adha kudkure :
    async(_, {rejectWithValue}) => {
        try{
            const response = await api.fetchStats();
            return response.data;
        }catch(err){
            return rejectWithValue(err.response.data)
        }
    }
)





//  Initial State :
//  Redux ku Epavum oru initial state venum kandipa
//  kuduthey aaganum bcz backend la irunthu data fetch panna mudiyalana apa Application crash aagum
//  so adhuku oru initial state kuduthutu app la load aagum pothu athula irunthu data fetch panniduvom

const initialState = {
  thoughts: [], // list of thoughts Array (backend data)
  currentThought: null, // single selected thought (for edit or details)
  loading: false, // spinner / loading status
  error: null, // backend error messages
  filters: {
    search: "",
    category: "",
    tag: "",
    isFavourite: "",
  }
}


// Slice :

const thoughtSlice = createSlice({
    name:"thoughts",
    initialState,
    reducers:{
        setFilters: (state, action) => {
            state.filters = { ...state.filters, ...action.payload }
        },
        clearFilters: (state) => {
            state.filters = initialState.filters
        },
        clearError: (state) => {
            state.error = null
        },
    }, // idhu  normal synchronous handle panna  (ex: add, delete)
   
   

    extraReducers:(builder) => { // async operations (API calls) handle panna use panurom
        builder
            .addCase(getThoughts.pending, (state) => {
                state.loading = true,
                state.error = null
            })
            .addCase(getThoughts.fulfilled, (state, action) => {
                state.loading = false,
                state.thoughts = action.payload.data;
            })
            .addCase(getThoughts.rejected, (state, action) => {
                state.loading = false,
                state.error = action.payload;
            })



            //Create Thought cases :
            .addCase(createThought.pending, (state) => {
                state.loading = true,
                state.error = null
            })
            .addCase(createThought.fulfilled, (state , action) => {
                state.loading = false;
                state.thoughts.unshift(action.payload.data); // add panna mudiyum    
            
            })
            .addCase(createThought.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // Update Thought Cases
            .addCase(updateExistingThought.fulfilled, (state , action) => {
              const index = state.thoughts.findIndex((thought) => thought._id === action.payload.data._id);
               if(index !== -1){
                    state.thoughts[index] = action.payload.data;
                }
            })


            

            // Delete Thought cases :
            .addCase(removeThought.fulfilled, (state, action) => {
                state.thoughts = state.thoughts.filter((thought) => thought._id !== action.payload);
            })


            // Toggle Favorite cases :
            .addCase(toggleThoughtFavorite.fulfilled, (state, action) => {

                const index = state.thoughts.findIndex((thought) => thought._id === action.payload.data._id);
                if(index !== -1){
                    state.thoughts[index] = action.payload.data;
                }
            })

            // get favorites
             .addCase(getFavoriteThoughts.fulfilled, (state, action) => {
                state.thoughts = action.payload.data;
            })

            // get Stats :
            .addCase(getThoughtStats.fulfilled, (state , action) => {
                state.stats = action.payload.data;
                state.loading = false ;
            })

            

            

    }
})


export const { setFilters, clearFilters, clearError } = thoughtSlice.actions;
export default thoughtSlice.reducer;
