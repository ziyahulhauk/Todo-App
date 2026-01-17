
import tick from "../assets/right.jpg"
import not_tick from "../assets/nottick.png"
import delete_tick from "../assets/delete.png"

const TodoItems = ({text,id,isComplete,deleteTodo,toggle}) => {
  return (
    <div className='flex items-center my-4 gap-2  bg-white text-white  rounded-full'>
      <div className='flex flex-1 items-center cursor-pointer' onClick={()=>{toggle(id)}}>
        <img src={isComplete?tick:not_tick} alt="" className='w-6'/>
        <p className={`text-slate-900 ml-4 text-[17px] decoration-slate-900 ${isComplete ?"line-through":""}`}>{text}</p>
      </div>
      <img onClick={()=>{deleteTodo(id)}} src={delete_tick} alt="" className='w-9 cursor-pointer'/>
    </div>
  )
}
export default TodoItems
