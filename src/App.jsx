import { useSelector,useDispatch } from "react-redux"
import { increment, decrement, reset } from "./counterSlice";
import { colorChange } from "./colorSilce";
import { handleTask ,addTask,deleteTask,doneTask} from "./todoSlicer";
function App() {
  
const count=useSelector((state=>state.counter))
const color=useSelector((state=>state.color))
const todo=useSelector((state=>state.todo))
const dispatch =useDispatch()




  return (
    <>
     {/* <p style={{textAlign:'center'}}>{count}</p>
     <div style={{display:'flex',gap:'10px',justifyContent:'center',alignItems:'center'}}>
     <button onClick={()=>dispatch(increment())}>+</button>
     <button onClick={()=>dispatch(decrement())}>-</button>
     <button onClick={()=>dispatch(reset())}>RESET</button>
     <input type="text" onChange={()=>dispatch((colorChange(event.target.value)))} />
     <div style={{background:color,height:"100px",width:"100px"}}></div>
       </div> */}

       <div style={{display:'flex',gap:'10px',justifyContent:'center',alignItems:'center',margin:"100px"}}> 
        <input type="text" onChange={()=>dispatch(handleTask(event.target.value))} value={todo.input}/>
        <button onClick={()=>dispatch(addTask())}>Add task</button>
          </div>
        <div> 
        <ul>{todo.task.map(item=> {
          return(
            
            <div key={item.id} style={{display:'flex',gap:'20px',marginTop:"10px",justifyContent:'center',alignItems:'center',
              textDecoration:item.completed?'line-through':'none'}}>
          <li>{item.task}</li>
          <button onClick={()=>dispatch(deleteTask(item.id))}>Delete</button>
          <button onClick={()=>dispatch(doneTask(item.id))}>Done</button>
           </div>
           
          )
           })} </ul>
        </div>
        
     
    </>
  )
}

export default App
