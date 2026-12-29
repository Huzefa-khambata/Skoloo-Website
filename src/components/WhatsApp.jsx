import { Component } from "react";
import { SITE } from "../site";

export const DEMO_MESSAGE = `Hello, I would like a demo of ${SITE.name} for my school.`;

/** A link that opens WhatsApp with the message already written. The visitor presses send. */
export default class WhatsApp extends Component {
  render() {
    const { message = DEMO_MESSAGE, className = "button", children } = this.props;
    return (
      <a
        className={className}
        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener"
      >
        {children}
      </a>
    );
  }
}
