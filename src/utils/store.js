import { configureStore } from "@reduxjs/toolkit";
import  Sidebarslice from "./sidebarslice";

const store=configureStore({
    reducer:{
         
         sidebar:Sidebarslice,

    }
})

export default store;