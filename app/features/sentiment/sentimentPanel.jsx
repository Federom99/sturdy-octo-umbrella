import React, { useState} from "react"
import {useSelector, useDispatch} from "react-redux"
import { setText, analyzeSentiment } from "./sentimentSlice"
import {TextField, CircularProgress, Box, Typography, Paper} from "@mui/material"
import debounce from "lodash/debounce"


export default function SentimentPanel(){

    const dispatch = useDispatch()
    const {text, result, status, error} = useSelector((state)=>state.sentiment)
    const [localText, setLocalText] = useState(text)

    const debouncedAnalyze = debounce((value) =>{

            dispatch(setText(value))
            if(value.trim()) dispatch(analyzeSentiment(value))


    }, 500)


    const handleChange = (e) => {
        setLocalText(e.target.value)
        debouncedAnalyze(e.target.value)
    }


    return (

        <Box  display="flex" flexDirection={{xs: "column", md:"row"}} p={2} gap={2}   >
        <Paper >

            <TextField
            label= "enter text"
            value={localText}
            onChange={handleChange}
            inputProps= {{ "aria-label": "text input for sentiment analysis" }}
            
            >



            </TextField>



        </Paper>

        <Paper>

        {status === "loading" && <CircularProgress />}
        {status === "failed" && <Typography> {error} </Typography>  }
        {status === "succeeded" && result && (
            <Box>
                <Typography> {result.label} </Typography>
                <Typography> 
                    
                    Confidence: pos {result.probability.pos}, neg {result.probability-neg}, neutral: {result.probability.neutral}
                     </Typography>


            </Box>
        )}

        {!status && <Typography> Enter text to analyze sentiment. </Typography>}

        </Paper>


        </Box>



    )



}