import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";


const todoSlicer=createSlice( {
    name:'todo',
    initialState:{
    input:'',
    task:[]
     },
    
    reducers:{
       handleTask:((state,action)=> { state.input=action.payload } ),
       
       addTask:((state)=>{  
        
        let tasks={
            id:Date.now(),
            task:state.input,
            completed:false
        }
        state.task.push(tasks)
       state.input=""
      }),

      deleteTask:((state,action)=> { 
        console.log(state);
        
       state.task=state.task.filter(item=>item.id!==action.payload)
      }),

      doneTask:((state,action)=> {
          state.task.map(item=> {
            if(item.id===action.payload) {
              item.completed=!item.completed
              
            }
          })
      })

      
    }
})

console.log(todoSlicer.getInitialState());


export const {handleTask,addTask,deleteTask,doneTask}=todoSlicer.actions
export default todoSlicer.reducer