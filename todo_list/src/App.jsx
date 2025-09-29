import { useState } from 'react'
import TodoList from './components/TodoList/TodoList'
import AddTodo from './components/Addtodo/AddTodo'


function App() {
  const[list,setList] =useState([
        {id:1, todoData: 'todo 1', finished: false},
        {id:2, todoData: 'todo 2', finished:false}
    ]);

  

  return (
    <>
    <AddTodo updateList={(todo) => setList([...list,{id:list.length,todoData:todo,finished:false}])}/>
    <TodoList  list = {list}/>
   
    </>
  )
}

export default App
