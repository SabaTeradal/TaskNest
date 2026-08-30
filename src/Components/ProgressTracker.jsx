import React from 'react'

export default function ProgressTracker({ tasks = [], todaysTasks = [], urgentTasks = [] }) {
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length
  const pendingTasks = totalTasks - completedTasks
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)

  return (
    <div className='progress-tracker'>
      <h2>Progress overview</h2>

      <div className='stats-grid'>
        <div className='stat-box'>
          <span>Total</span>
          <strong>{totalTasks}</strong>
        </div>
        <div className='stat-box'>
          <span>Completed</span>
          <strong>{completedTasks}</strong>
        </div>
        <div className='stat-box'>
          <span>Pending</span>
          <strong>{pendingTasks}</strong>
        </div>
      </div>

      <div className='summary-panel'>
        <div className='summary-card'>
          <span className='summary-label'>Today</span>
          <strong>{todaysTasks.length}</strong>
          <small>tasks due today</small>
        </div>
        <div className='summary-card warning'>
          <span className='summary-label'>Urgent</span>
          <strong>{urgentTasks.length}</strong>
          <small>overdue items</small>
        </div>
      </div>

      <div className='progress-meta'>
        <span>{progress}% complete</span>
      </div>
      <div className='progress-bar'>
        <div style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
