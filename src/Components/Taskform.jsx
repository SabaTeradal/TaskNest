import React, { useState } from 'react'

export default function Taskform({ addTask }) {
  const [task, setTask] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [category, setCategory] = useState('General')
  const [dueDate, setDueDate] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!task.trim()) return

    addTask({
      id: Date.now(),
      text: task.trim(),
      priority,
      category,
      dueDate,
      favorite: false,
      completed: false,
    })

    setTask('')
    setPriority('Medium')
    setCategory('General')
    setDueDate('')
  }

  return (
    <form onSubmit={handleSubmit} className='task-form'>
      <div id='inp'>
        <input
          type='text'
          placeholder='Enter your task...'
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type='submit'>Add Task</button>
      </div>

      <div id='btns'>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value='High'>High</option>
          <option value='Medium'>Medium</option>
          <option value='Low'>Low</option>
        </select>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value='General'>General</option>
          <option value='Personal'>Personal</option>
          <option value='Work'>Work</option>
        </select>

        <input
          type='date'
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className='date-input'
        />
      </div>
    </form>
  )
}