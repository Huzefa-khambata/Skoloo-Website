import { Component } from "react";

/** The three books. */
export default class Logo extends Component {
  render() {
    const { ink = "#4a3f3c" } = this.props;
    return (
      <svg viewBox="38 48 221 233" className="logo-mark" aria-hidden="true">
        <path
          fill={ink}
          d="M84 51h154c5 0 7 5 5 9-9 21-9 43 0 65 18 8 14 14 14 40s0 26-14 38c-9 22-9 44 0 66 2 4 0 9-5 9H84c-60 0-58-68-24-82 9-21 9-44-6-67-28-24-14-78 30-78z"
        />
        <path fill="#78c6a0" d="M83 70h137c-7 17-7 33 0 50H83c-33 0-33-50 0-50z" />
        <path fill="#f47a87" d="M77 140h137c33 0 33 50 0 50H77c7-17 7-33 0-50z" />
        <path fill="#ffd666" d="M83 209h137c-7 17-7 33 0 50H83c-33 0-33-50 0-50z" />
        <path fill={ink} d="M80 86h116v19H80zM100 155h116v19H100zM80 224h116v19H80z" />
      </svg>
    );
  }
}
