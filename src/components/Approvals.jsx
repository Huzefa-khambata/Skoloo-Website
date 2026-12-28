import { Component } from "react";

const REQUESTS = [
  ["Fee discounts", "The balance changes only after a yes."],
  ["Exam results", "Parents see them only after they are approved."],
  ["Teacher leave", "With the dates, the reason and who asked."],
  ["Transfer certificates", "Printed with a number once approved."],
];

export default class Approvals extends Component {
  render() {
    return (
      <section className="band">
        <div className="wrap approvals">
          <h2>Nothing important happens without the head’s yes</h2>
          <img
            className="screen"
            src="/images/approval.webp"
            width="1500"
            height="844"
            loading="lazy"
            alt="Approvals page with a ₹3,000 fee discount open and buttons to approve or reject"
          />
          <dl>
            {REQUESTS.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }
}
