function Loginpage() {
  return (
    <main className="page login-page">
      <section className="login-card">
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Log in to Learnly</h1>
        <p className="page-lead">Enter your details to continue.</p>
        <form>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
            />
          </label>
          <button className="primary-button" type="button" disabled>
            Sign in (not connected)
          </button>
        </form>
      </section>
    </main>
  )
}

export default Loginpage
