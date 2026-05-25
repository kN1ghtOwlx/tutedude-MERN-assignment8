import React from 'react'

const Home = () => {
  return (
    <div>
        <div className='Todo-title'>
            <h1>Todo List</h1>
        </div>
        <div className='add-todo-bar'>
            <input type="text" placeholder='New Todo' className='todo-input'/>
            <button type='submit' className='todo-btn'>Add Todo</button>
        </div>
        <div className='todo-list'>
            <p>Loading Todo...</p>
        </div>
    </div>
  )
}

export default Home