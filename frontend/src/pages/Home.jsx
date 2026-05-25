import React, { useEffect, useState } from 'react'
import TodoComponent from '../components/TodoComponent.jsx'
import api from '../api/api.js';

const Home = () => {

    const [todo, setTodo] = useState([]);
    const [loading, setLoading] = useState(false);
    const [task, setTask] = useState("");
    const [adding, setAdding] = useState(false);

    const fetchTodo = async () => {
        try {
            setLoading(true)
            const res = await api.get("/todo")
            console.log(res.data);
            setTodo(res.data);
            setLoading(false)
        } catch (error) {
            console.log("Error in fetching notes: ", error)
        }
    }

    useEffect(() => {
        fetchTodo();
    }, [])

    const handleAdd = async (e) => {
        e.preventDefault();
        if(!task.trim()){
            alert("Add a todo first")
        };

        setAdding(true);

        try {
            await api.post("/todo", {
                todo: task
            });

            // alert("Todo Added Succesfully!")
            await fetchTodo();
            setTask("")
            setAdding(false)
        } catch (error) {
            console.log("Error in handleAdd: ", error)
            setAdding(false)
        }
    }

  return (
    <div className='home-page'>
        <div className='odo-title'>
            <h1>Todo List</h1>
        </div>
        <div className='add-todo-bar'>
            <input type="text" placeholder='New Todo' className='todo-input' value={task} onChange={(e) => setTask(e.target.value)}/>
            <button type='submit' className='todo-btn btn' onClick={handleAdd} disabled={adding}>Add Todo</button>
        </div>
        <div className='todo-list'>
            {loading && <div className='todo-laoding'>Loading.....</div>}
            {todo.length === 0 && !loading && <div className='todo-laoding'>No Todo yet</div>}
            {todo.length > 0 && todo.map((todo, index) => (
                <TodoComponent key={todo._id} todo={todo} index={index} fetchTodo={fetchTodo}/>
            ))}
        </div>
    </div>
  )
}

export default Home