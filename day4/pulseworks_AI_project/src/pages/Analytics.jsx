const bars = [42, 64, 51, 78, 60, 88, 70]
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function Analytics() {
  return (
    <div className="page">
      <header className="page-header">
        <div><p className="eyebrow">YOUR OVERVIEW</p><h1>Analytics</h1><p className="page-description">See your team’s momentum at a glance.</p></div>
        <button className="secondary-button" type="button">This week <span>⌄</span></button>
      </header>
      <section className="summary-grid" aria-label="Weekly analytics">
        <article className="summary-card"><div className="summary-top"><span>Tasks completed</span><span className="summary-icon green">✓</span></div><strong>48</strong><span className="summary-note"><b>↑ 12%</b> vs last week</span></article>
        <article className="summary-card"><div className="summary-top"><span>Productive hours</span><span className="summary-icon violet">◷</span></div><strong>32.4 <small>hrs</small></strong><span className="summary-note"><b>↑ 8%</b> vs last week</span></article>
        <article className="summary-card"><div className="summary-top"><span>Team focus score</span><span className="summary-icon orange">✦</span></div><strong>86<small>/100</small></strong><span className="summary-note"><b>↑ 4%</b> vs last week</span></article>
      </section>
      <section className="chart-panel">
        <div className="section-heading"><div><h2>Tasks completed</h2><p>A steady week of getting things done.</p></div><span className="chart-legend"><i></i> Completed</span></div>
        <div className="chart" role="img" aria-label="Bar chart showing tasks completed each day this week">
          <div className="chart-grid"><span>20</span><span>15</span><span>10</span><span>5</span><span>0</span></div>
          <div className="chart-bars">{bars.map((height, index) => <div className="chart-column" key={days[index]}><div className={`bar${index === 5 ? ' bar-highlight' : ''}`} style={{ height: `${height}%` }}></div><span>{days[index]}</span></div>)}</div>
        </div>
      </section>
      <section className="insight-card"><span className="insight-icon">✦</span><div><strong>Your best focus day was Saturday</strong><p>You completed 18 tasks — that’s 30% above your daily average. Keep the momentum going!</p></div><span className="insight-arrow">↗</span></section>
    </div>
  )
}
