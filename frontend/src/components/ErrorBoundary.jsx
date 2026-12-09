import { Component } from 'react'

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('A page failed to render:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <section
          role="alert"
          className="rounded-2xl border border-red-200 bg-white p-6 text-red-700 shadow-sm"
        >
          <h1 className="font-semibold">This page encountered an error.</h1>
          <p className="mt-2 text-sm text-red-600">
            The rest of the app is still available. Use the menu to go to another
            page.
          </p>
        </section>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary;