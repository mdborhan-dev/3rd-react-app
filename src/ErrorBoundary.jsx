import React, { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(error) {
    /* there's two option getDerivedStateFromError renders UI of error and componentDidCatch method logs the error */
    return {
      hasError: true,
    };
  }
  componentDidCatch(error, info) {
    console.log(error);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h3>There's some error</h3>
        </div>
      );
    }
    return this.props.children;
  }
}
export default ErrorBoundary;
