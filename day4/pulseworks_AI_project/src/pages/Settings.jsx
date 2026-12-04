import { useState } from 'react'

export default function Settings() {
  const [saved, setSaved] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSaved(true)
  }

  return (
    <div className="page">
      <header className="page-header"><div><p className="eyebrow">PREFERENCES</p><h1>Settings</h1><p className="page-description">Make PulseWorks feel like your workspace.</p></div></header>
      <form className="settings-panel" onSubmit={handleSubmit}>
        <div className="section-heading"><div><h2>Profile</h2><p>Update your personal information.</p></div></div>
        <div className="settings-avatar-row"><div className="avatar large-avatar">JD</div><div><strong>Profile photo</strong><p>Shown across your workspace.</p></div><button type="button" className="secondary-button">Change photo</button></div>
        <div className="form-grid">
          <label>First name<input name="firstName" defaultValue="Jamie" /></label>
          <label>Last name<input name="lastName" defaultValue="Davis" /></label>
          <label className="full-width">Email address<input name="email" type="email" defaultValue="jamie@pulseworks.ai" /></label>
        </div>
        <div className="settings-divider"></div>
        <div className="section-heading"><div><h2>Notifications</h2><p>Choose what updates you’d like to receive.</p></div></div>
        <label className="toggle-row"><span><strong>Task reminders</strong><small>Get a nudge when a task is due.</small></span><input type="checkbox" defaultChecked /></label>
        <label className="toggle-row"><span><strong>Weekly productivity summary</strong><small>A quick recap of your week, every Monday.</small></span><input type="checkbox" defaultChecked /></label>
        <div className="settings-footer">{saved && <span className="saved-message">Settings saved.</span>}<button className="primary-button" type="submit">Save changes</button></div>
      </form>
    </div>
  )
}
