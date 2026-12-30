import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="grid min-h-dvh place-items-center p-6 text-center">
        <div>
          <h1 className="text-2xl font-bold">Something went wrong</h1>
          <p className="mt-3 text-muted">Reload the page to try again.</p>
          <button type="button" className="btn btn-primary mt-6" onClick={() => window.location.reload()}>Reload</button>
        </div>
      </div>
    );
  }
}
