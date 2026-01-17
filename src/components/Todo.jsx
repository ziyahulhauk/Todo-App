import React, { useEffect,useRef, useState } from 'react'
import TodoItems from "./TodoItems"

const Todo = () => {
    const inputRef=useRef();

    const [todoList,setTodoList]=useState([]);
    
const add=()=>{
  const inputText=inputRef.current.value.trim();
  if(inputText===""){
    return;
  }
  const newTodo={
    id: Date.now(),
    text: inputText,
    isComplete: false,
  }
  setTodoList((prev)=>[...prev,newTodo]);
  inputRef.current.value="";
}
const deleteTodo=(id)=>{
  setTodoList((prvTodes)=>{
    return prvTodes.filter((todo)=>todo.id !==id)
  })
}
const toggle=(id)=>{
setTodoList((prevTodes)=>{
    return prevTodes.map((todo)=>{
        if(todo.id===id){
            return {...todo,isComplete:!todo.isComplete}
        }
        return todo;
    })
})
}
useEffect(()=>{
    console.log(todoList);
},[todoList])

  return (
    <div className='bg-white place-self-center flex flex-col rounded-2xl  h-130 p-6 shadow-2xl '>
        <div className='flex items-center mt-3 gap-2 justify-center mr-2 backdrop-blur-md bg-white/80'>
          <h1 className='text-2xl font-bold text-center text-gray-800 mb-3'>TO-Do List</h1>
        </div>
        <div className='flex items-center bg-gray-100 
rounded-full px-2 py-2 shadow-inner mt-5'>
            <input ref={inputRef} type="text" placeholder='Add Your Task...' className='flex-1 bg-transparent 
    px-4 text-gray-700 
    outline-none'/>
            <button onClick={add} className='px-5 py-2 
    bg-blue-500 text-white 
    rounded-full font-semibold 
    hover:bg-blue-600 
    active:scale-95 transition text-center mb-0.2'>ADD</button>
        </div>
        <div>
            {todoList.map((item,index)=>{
              return <TodoItems key={index} text={item.text} id={item.id} isComplete={item.isComplete} deleteTodo={deleteTodo} toggle={toggle}/>
            })}
        </div>
    </div>
  )
}
export default Todo
