function Coursepage() {
  const courses = [
    { title: 'Web Development', description: 'Learn the basics of building websites.' },
    { title: 'UI/UX Design', description: 'Explore how to design clear digital experiences.' },
    { title: 'Digital Marketing', description: 'Learn the fundamentals of online marketing.' },
  ]

  return (
    <main className="page">
      <section className="page-heading">
        <p className="eyebrow">COURSE CATALOG</p>
        <h1>Explore courses</h1>
        <p className="page-lead">Choose a subject and start learning.</p>
      </section>
      <section className="course-grid" aria-label="Available courses">
        {courses.map((course, index) => (
          <article className="content-card course-card" key={course.title}>
            <span className="card-number">COURSE 0{index + 1}</span>
            <h2>{course.title}</h2>
            <p>{course.description}</p>
            <button className="text-button" type="button" disabled>
              Course coming soon
            </button>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Coursepage
