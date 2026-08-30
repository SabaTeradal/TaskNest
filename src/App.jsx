import React, { useEffect, useState } from 'react'
import Taskform from './Components/Taskform'
import Tasklist from './Components/Tasklist'
import ProgressTracker from './Components/ProgressTracker'

const priorityOrder = { High: 3, Medium: 2, Low: 1 }

const getInitialTasks = () => {
  try {
    const savedTasks = localStorage.getItem('tasks')
    return savedTasks ? JSON.parse(savedTasks) : []
  } catch {
    return []
  }
}

export default function App() {
  const [tasks, setTasks] = useState(getInitialTasks)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('priority')
  const [draggingTaskId, setDraggingTaskId] = useState(null)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    document.body.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const addTask = (task) => {
    setTasks((prev) => [task, ...prev])
  }

  const toggleTask = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const toggleFavorite = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, favorite: !task.favorite } : task
      )
    )
  }

  const deleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }

  const editTask = (taskId, newText) => {
    if (!newText || !newText.trim()) return

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, text: newText.trim() } : task
      )
    )
  }

  const reorderTasks = (taskId, targetTaskId) => {
    if (!taskId || !targetTaskId || taskId === targetTaskId) return

    setTasks((prev) => {
      const next = [...prev]
      const fromIndex = next.findIndex((task) => task.id === taskId)
      const toIndex = next.findIndex((task) => task.id === targetTaskId)

      if (fromIndex < 0 || toIndex < 0) return prev

      const [movedTask] = next.splice(fromIndex, 1)
      next.splice(toIndex, 0, movedTask)
      return next
    })
  }

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed))
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.text.toLowerCase().includes(search.toLowerCase())
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'active'
          ? !task.completed
          : task.completed

    return matchesSearch && matchesFilter
  })

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'priority') {
      return priorityOrder[b.priority] - priorityOrder[a.priority]
    }

    if (sortBy === 'favorite') {
      return Number(b.favorite) - Number(a.favorite)
    }

    if (sortBy === 'dueDate') {
      if (!a.dueDate && !b.dueDate) return 0
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return new Date(a.dueDate) - new Date(b.dueDate)
    }

    return 0
  })

  const today = new Date().toISOString().split('T')[0]
  const todaysTasks = tasks.filter((task) => !task.completed && task.dueDate === today)
  const urgentTasks = tasks.filter(
    (task) => !task.completed && task.dueDate && new Date(task.dueDate) < new Date(today)
  )

  return (
    <div className='app-shell'>
      <div className='topbar'>
        <button
          type='button'
          className='theme-toggle'
          onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        >
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>

      <h1>Task Nest</h1>
      <h4><i>The friendly task manager</i></h4>

      <Taskform addTask={addTask} />

      <div className='toolbar'>
        <input
          type='text'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder='Search tasks...'
          className='search-input'
        />

        <div className='filter-group'>
          {['all', 'active', 'completed'].map((value) => (
            <button
              key={value}
              type='button'
              className={filter === value ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter(value)}
            >
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </button>
          ))}
        </div>

        <select
          className='sort-select'
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value='priority'>Sort: Priority</option>
          <option value='favorite'>Sort: Favorites</option>
          <option value='dueDate'>Sort: Due Date</option>
        </select>

        {tasks.some((task) => task.completed) && (
          <button type='button' className='clear-btn' onClick={clearCompleted}>
            Clear Completed
          </button>
        )}
      </div>

      <Tasklist
        tasks={sortedTasks}
        toggleTask={toggleTask}
        toggleFavorite={toggleFavorite}
        deleteTask={deleteTask}
        editTask={editTask}
        reorderTasks={reorderTasks}
        draggingTaskId={draggingTaskId}
        setDraggingTaskId={setDraggingTaskId}
      />
      <ProgressTracker
        tasks={tasks}
        todaysTasks={todaysTasks}
        urgentTasks={urgentTasks}
      />
    </div>
  )
}