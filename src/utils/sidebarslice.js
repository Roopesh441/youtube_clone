import { createSlice } from "@reduxjs/toolkit"
const sidebarSlice=createSlice({
    name:"Sidebar",
    initialState:{
        isSideOpen:true
    },
    reducers:{
        toggleSidebar:(state)=>{
            state.isSideOpen=!state.isSideOpen;
        }
    }



}
    
);
export const  {toggleSidebar} =sidebarSlice.actions;
export default sidebarSlice.reducer