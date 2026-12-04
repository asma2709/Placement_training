import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('PulseWorks encountered an unexpected error:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-screen">
          <div className="error-card">
            <span className="brand-mark">P</span>
            <h1>Something went wrong</h1>
            <p>PulseWorks couldn’t load this page. Try refreshing to get back on track.</p>
            <button type="button" className="primary-button" onClick={() => window.location.reload()}>
              Refresh page
            </button>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}
