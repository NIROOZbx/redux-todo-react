import { createSlice } from "@reduxjs/toolkit";
import { createElement } from "react";


const colorSlicer=createSlice({
    name:"color",
    initialState:"black",
    reducers:{
        colorChange:((state,action)=>state=action.payload)
    }
})

console.log(colorSlicer);


export const {colorChange}=colorSlicer.actions
export default colorSlicer.reducer