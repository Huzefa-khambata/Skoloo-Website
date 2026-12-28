import { Component } from "react";

const STEPS = [
  ["The parent opens Fees", "They see what the school charged, what is paid and what is left."],
  ["They pay what they can", "The full amount or part of it, by UPI, card or net banking."],
  [
    "The payment is checked",
    "It is recorded only after Razorpay confirms the money. A failed payment never shows as paid.",
  ],
  [
    "Everyone has the receipt",
    "It goes to the parent’s email, and the office sees the payment on its own fee page.",
  ],
];

export default class Payment extends Component {
  render() {
    return (
      <section className="band is-yellow">
        <div className="wrap payment">
          <div>
            <h2>From “pay fees” to a printed receipt</h2>
            <ol>
              {STEPS.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <img
            className="paper"
            src="/images/receipt.webp"
            width="1100"
            height="1142"
            loading="lazy"
            alt="Fee receipt with the school’s name, a Paid stamp, three fees and the total of ₹5,000"
          />
        </div>
      </section>
    );
  }
}
