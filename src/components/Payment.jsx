import { Component, createRef } from "react";
import { Heading } from "./Motion";
import { canMove } from "../motion";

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

/**
 * With movement on, the section stays still on the screen while you scroll, and each part of the
 * scroll plays one step. Without it, all steps and the receipt are simply shown.
 */
export default class Payment extends Component {
  constructor(props) {
    super(props);
    this.state = { step: canMove ? 1 : STEPS.length };
    this.box = createRef();
  }

  componentDidMount() {
    if (!canMove) return;
    window.addEventListener("scroll", this.follow, { passive: true });
    window.addEventListener("resize", this.follow);
    this.follow();
  }

  componentWillUnmount() {
    window.removeEventListener("scroll", this.follow);
    window.removeEventListener("resize", this.follow);
    cancelAnimationFrame(this.frame);
  }

  follow = () => {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => {
      const { top, height } = this.box.current.getBoundingClientRect();
      const travel = height - window.innerHeight;
      const part = travel > 0 ? -top / travel : 0;
      const step = Math.min(Math.max(Math.floor(part * STEPS.length) + 1, 1), STEPS.length);
      if (step !== this.state.step) this.setState({ step });
    });
  };

  render() {
    const { step } = this.state;
    return (
      <section
        className="band is-yellow payment-band"
        data-color="yellow"
        data-step={step}
        ref={this.box}
      >
        <div className="wrap payment">
          <div>
            <Heading>From “pay fees” to a printed receipt</Heading>
            <ol>
              {STEPS.map(([title, text], index) => (
                <li
                  key={title}
                  className={index + 1 === step ? "is-now" : index + 1 < step ? "is-past" : ""}
                >
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="scene">
            <div className="paper receipt">
              <img
                src="/images/receipt.webp"
                width="1100"
                height="1142"
                alt="Fee receipt marked Paid, with the school’s name, three fees and the total of ₹5,000"
              />
              <span className="stamp" aria-hidden="true">
                <b>Paid</b>10 Dec 2026
              </span>
            </div>
            <div className="scene-phone" aria-hidden="true">
              <img src="/images/parent-fees.webp" width="640" height="1385" alt="" />
              <i className="tap" />
            </div>
          </div>
        </div>
      </section>
    );
  }
}
