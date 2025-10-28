import {configureStore} from "@reduxjs/toolkit"
import sentimentReducer from "../features/sentiment/sentimentSlice"


export const store = configureStore({
    reducer:{
        sentiment: sentimentReducer
    }
})