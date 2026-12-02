import { Component } from 'react';
import { reportError } from '../errorBus';
import Icon from './Icon';

/**
 * Catches errors thrown while rendering, so a broken page shows a message instead of a white screen.
 * `resetKey` (e.g. the current path) clears the error when it changes.
 * `fullPage` is the last-resort version used around the whole app.
 */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('UI error:', error, info?.componentStack);
    reportError(`Something went wrong: ${error.message}`);
  }

  componentDidUpdate(prev) {
    if (this.state.error && prev.resetKey !== this.props.resetKey) this.setState({ error: null });
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const panel = (
      <div className="card crash">
        <span className="crash-icon"><Icon name="alert" size={22} /></span>
        <h2>Something went wrong on this page</h2>
        <p className="muted">The rest of the shop still works. Try again, or head back to the home page.</p>
        <pre className="crash-detail">{error.message}</pre>
        <div className="crash-actions">
          <button className="btn btn-primary" onClick={() => this.setState({ error: null })}><Icon name="refresh" size={18} /> Try again</button>
          <button className="btn btn-outline" onClick={() => window.location.assign("/")}>Back to the shop</button>
        </div>
      </div>
    );

    return this.props.fullPage ? <div className="crash-page">{panel}</div> : panel;
  }
}
