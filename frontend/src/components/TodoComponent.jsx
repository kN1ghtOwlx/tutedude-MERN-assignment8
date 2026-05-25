import React from 'react'
import api from '../api/api'

const TodoComponent = ({todo, index, fetchTodo}) => {

    const handleDel = async () => {
        try {
            await api.delete(`/todo/${todo._id}`)
            fetchTodo();
            alert("Todo deleted Succesfully!")
        } catch (error) {
            console.log("Error deleting todo:", error);
        }
    }


  return (
    <div className='todo-card'>
        <div className='todo-card-num'>
            <p>{index + 1}.</p>
        </div>
        <div className='todo-card-todo'>
            <p>{todo.todo}</p>
        </div>
        <div className='todo-card-del-btn'>
            <button className='del-btn btn' onClick={handleDel}>Delete</button>
        </div>
    </div>
  )
}

export default TodoComponent