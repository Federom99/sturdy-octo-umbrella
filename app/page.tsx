import React from "react";
import {Provider} from "react-redux"
import {store} from "./store/store"
import Header from "./components/Header"
import SentimentPanel from "./features/sentiment/sentimentPanel"
import {Container} from "@mui/material"

export default function Home() {
  return (
   <Provider store={store}>

    <Header />
    <Container>

      <SentimentPanel />

    </Container>



   </Provider>
  );
}
