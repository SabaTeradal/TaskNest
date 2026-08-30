import React, { useState } from 'react'

export default function Tasklist({
  tasks = [],
  toggleTask,
  toggleFavorite,
  deleteTask,
  editTask,
  reorderTasks,
  draggingTaskId,
  setDraggingTaskId,
}) {
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [editValue, setEditValue] = useState('')

  const handleEditStart = (task) => {
    setEditingTaskId(task.id)
    setEditValue(task.text)
  }

  const handleEditSave = (taskId) => {
    if (!editValue.trim()) return
    editTask(taskId, editValue)
    setEditingTaskId(null)
    setEditValue('')
  }

  const getUrgencyClass = (task) => {
    if (!task.dueDate) return ''

    const today = new Date().toISOString().split('T')[0]
    const dueDate = new Date(task.dueDate)
    const todayDate = new Date(today)

    if (task.completed) return ''
    if (task.dueDate === today) return 'due-today'
    if (dueDate < todayDate) return 'overdue'
    return 'upcoming'
  }

  return (
    <div className='task-list'>
      <h2>Your tasks</h2>

      {tasks.length === 0 ? (
        <div className='empty-state'>
          <p>No tasks match this view yet.</p>
        </div>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li
              key={task.id}
              className={
                task.completed
                  ? 'task-item completed'
                  : `task-item ${getUrgencyClass(task)}`
              }
              draggable
              onDragStart={(e) => {
                e.dataTransfer.effectAllowed = 'move'
                setDraggingTaskId(task.id)
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                reorderTasks(draggingTaskId, task.id)
                setDraggingTaskId(null)
              }}
            >
              <div className='task-main'>
                <input
                  type='checkbox'
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />

                <div className='task-text'>
                  {editingTaskId === task.id ? (
                    <div className='inline-edit'>
                      <input
                        type='text'
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        autoFocus
                      />
                      <div className='inline-edit-actions'>
                        <button type='button' className='secondary-btn' onClick={() => handleEditSave(task.id)}>
                          Save
                        </button>
                        <button type='button' className='danger-btn' onClick={() => setEditingTaskId(null)}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className='task-header'>
                        <span>{task.text}</span>
                        <button
                          type='button'
                          className={task.favorite ? 'favorite-btn active' : 'favorite-btn'}
                          onClick={() => toggleFavorite(task.id)}
                          aria-label='Toggle favorite'
                        >
                          {task.favorite ? '★' : '☆'}
                        </button>
                      </div>

                      <div className='task-meta'>
                        <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                          {task.priority}
                        </span>
                        <span className='category-tag'>{task.category}</span>
                        {task.dueDate && <span className='due-date'>Due: {task.dueDate}</span>}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {editingTaskId !== task.id && (
                <div className='task-actions'>
                  <button type='button' className='secondary-btn' onClick={() => toggleTask(task.id)}>
                    {task.completed ? 'Undo' : 'Done'}
                  </button>
                  <button type='button' className='secondary-btn' onClick={() => handleEditStart(task)}>
                    Edit
                  </button>
                  <button type='button' className='danger-btn' onClick={() => deleteTask(task.id)}>
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
   