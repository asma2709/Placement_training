import { useEffect, useState } from 'react'
import axiosInstance from '../api/axiosInstance'

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    axiosInstance.get('/todos?_limit=6')
      .then(({ data }) => {
        if (active) setTasks(data)
      })
      .catch(() => {
        if (active) setError('We couldn’t load your tasks. Please try again.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => { active = false }
  }, [])

  function toggleTask(id) {
    setTasks((currentTasks) => currentTasks.map((task) => (
      task.id === id ? { ...task, completed: !task.completed } : task
    )))
  }

  const completedCount = tasks.filter((task) => task.completed).length

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">MONDAY, MAY 20, 2024</p>
          <h1>Good morning, Jamie <span className="wave">✦</span></h1>
          <p className="page-description">Here’s what’s happening with your work today.</p>
        </div>
        <button className="primary-button" type="button" onClick={() => window.alert('Task creation is coming soon.')}>
          <span>＋</span> New task
        </button>
      </header>

      <section className="summary-grid" aria-label="Task summary">
        <article className="summary-card">
          <div className="summary-top"><span>Tasks in progress</span><span className="summary-icon violet">↗</span></div>
          <strong>{Math.max(tasks.length - completedCount, 0)}</strong>
          <span className="summary-note"><b>↑ 12%</b> from last week</span>
        </article>
        <article className="summary-card">
          <div className="summary-top"><span>Completed this week</span><span className="summary-icon green">✓</span></div>
          <strong>{completedCount + 12}</strong>
          <span className="summary-note"><b>↑ 8%</b> from last week</span>
        </article>
        <article className="summary-card">
          <div className="summary-top"><span>Focus time</span><span className="summary-icon orange">◷</span></div>
          <strong>18.5 <small>hrs</small></strong>
          <span className="summary-note"><b>↑ 5%</b> from last week</span>
        </article>
      </section>

      <section className="tasks-panel">
        <div className="section-heading">
          <div><h2>Your tasks</h2><p>A little progress goes a long way.</p></div>
          <button type="button" className="text-button">View all <span>→</span></button>
        </div>
        <div className="task-tabs"><button className="tab active" type="button">All tasks <span>{tasks.length}</span></button><button className="tab" type="button">Today</button><button className="tab" type="button">Upcoming</button></div>
        {loading && <p className="status-message">Loading tasks…</p>}
        {error && <p className="status-message error-message">{error}</p>}
        {!loading && !error && (
          <ul className="task-list">
            {tasks.map((task, index) => (
              <li className="task-row" key={task.id}>
                <button
                  type="button"
                  className={`task-check${task.completed ? ' checked' : ''}`}
                  aria-label={task.completed ? `Mark ${task.title} incomplete` : `Complete ${task.title}`}
                  onClick={() => toggleTask(task.id)}
                >{task.completed ? '✓' : ''}</button>
                <div className="task-copy">
                  <strong className={task.completed ? 'task-completed' : ''}>{task.title}</strong>
                  <span>{index % 2 === 0 ? 'Product' : 'Marketing'} <i>·</i> {index % 2 === 0 ? 'Today' : 'Tomorrow'}</span>
                </div>
                <span className={`priority ${index % 3 === 0 ? 'priority-high' : 'priority-normal'}`}>
                  {index % 3 === 0 ? 'High' : 'Normal'}
                </span>
                <div className="task-avatar">{['JD', 'MK', 'AL'][index % 3]}</div>
                <button type="button" className="more-button" aria-label={`More options for ${task.title}`}>···</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
