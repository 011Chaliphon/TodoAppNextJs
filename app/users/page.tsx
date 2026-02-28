"use client"
import { useEffect, useState } from "react"

const Todo = () => {
    const [todos,setTodos] = useState([])
    const url = "https://jsonplaceholder.typicode.com/todos"

    useEffect(()=>{
        const fectTodos = async() =>{
            const res = await fetch (url);
            const data = await res.json();
            console.log(data)
            setTodos(data);
        };
        fectTodos();
    },[]);
}

const User = () => {
    const[user,setUsers] = useState([])
    const url = "https://jsonplaceholder.typicode.com/users"

    useEffect(()=>{
        const fectUser = async() =>{
            const res = await fetch (url);
            const data = await res.json();
            console.log(data)
            setUsers(data);
        };
        fectUser();
    },[]);
    
    return(
        <ul>
           {users.map((user) => <li  key={user.id}>{user.name}</li> )}
        </ul>
    )
}

const UserPage = () => {
  return (
    <>
        <User></User>
        <todo></todo>
    </>
  )
}
export default UserPage