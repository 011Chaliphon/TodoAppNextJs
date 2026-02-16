"use client"
import { useState } from "react"

const Indexpage = () => {
  const [todo, setTodo] = useState('')

  const [todos, setTodos] = useState([
    {id: 1, content: 'todo1'},
    {id: 2, content: 'todo2'},
    {id: 3, content: 'todo3'},
  ])

  const handletodoFormChange : ChangeEventHandler<HTMLInputElement>  = (event) => {
    setTodo(event.target.value)
  }

  const addTodo = () =>{
    setTodos([{id : todos.length+1,content: todo},...todos])
  }

  return (
    <div>
        <input type="text" onChange={handletodoFormChange} value={todo}/>
        <button onClick={addTodo}>Add todo</button>

        <ul>
          {todos.map(todo => <li key={todo.id}>{todo.content}</li>)}
        </ul>
    </div>
  )
}
export default Indexpage