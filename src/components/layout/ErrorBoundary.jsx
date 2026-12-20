import { Component } from "react";

/** Keeps one failed lazy section (e.g. a dropped chunk request) from blanking the whole page. */
export class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("Section failed to render:", error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
