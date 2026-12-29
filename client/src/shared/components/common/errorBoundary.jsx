import { Component } from 'react'

// Shows a message instead of a blank page when a screen crashes.
class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <main
        role="alert"
        className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center"
      >
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p>Please reload the page and try again.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="cursor-pointer rounded-lg bg-student-blue px-5 py-3 font-semibold text-white"
        >
          Reload page
        </button>
      </main>
    )
  }
}

export default ErrorBoundary
