import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"

export const analyzeSentiment = createAsyncThunk(

"sentiment/analyze",

async(text) =>{

await new Promise(resolve => setTimeout(resolve, 1000))


    const labels = ["pos", "neg", "neutral"];
    const label = labels[Math.floor(Math.random() * 3)]
    const probability = {

        pos: Math.random().toFixed(2),
        neg: Math.random().toFixed(2),
        neutral: Math.random().toFixed(2),


    }

    return {label, probability}
}
)

const sentimentSlice = createSlice({


    name: "sentiment",
    initialState: {
        text: "",
        result: null,
        status: "idle",
        error: null
    },

    reducers: {

        setText:(state, action) =>{
            state.text = action.payload
        }

    },
    extraReducers: (builder) => {
        builder
        .addCase(analyzeSentiment.pending, (state) =>{
            state.status = "loading"
            state.error = null
        })
        .addCase(analyzeSentiment.fulfilled, (state, action) =>{
            state.status = "succeeded"
            state.result = action.payload
        })
            .addCase(analyzeSentiment.rejected, (state, action) =>{
            state.status = "failed"
            state.error = action.error.message
        })
    }

})


export const { setText } = sentimentSlice.actions;
export default sentimentSlice.reducer;