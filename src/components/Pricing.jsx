import { Component, createRef } from "react";
import { SITE } from "../site";
import WhatsApp from "./WhatsApp";
import { Heading } from "./Motion";
import { onSeen } from "../motion";

const INCLUDED = [
  "Logins for the office, the head, teachers and parents",
  "Online fee payment, with receipts by email",
  "Your school’s own database and web address",
];

export default class Pricing extends Component {
  constructor(props) {
    super(props);
    this.state = { students: 500 };
    this.box = createRef();
  }

  componentDidMount() {
    this.stop = onSeen(this.box.current, this.sweep, 0.7);
  }

  componentWillUnmount() {
    this.stop();
    cancelAnimationFrame(this.frame);
  }

  // moves the slider by itself once, to show that it moves
  sweep = () => {
    const start = performance.now();
    const step = (now) => {
      const part = Math.min((now - start) / 1400, 1);
      const eased = 1 - (1 - part) ** 4;
      this.setState({ students: Math.round((100 + 400 * eased) / 10) * 10 });
      if (part < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  };

  pick = (event) => {
    this.stop();
    cancelAnimationFrame(this.frame);
    this.setState({ students: Number(event.target.value) });
  };

  render() {
    const { students } = this.state;
    return (
      <section className="band" id="price">
        <div className="wrap pricing">
          <div>
            <Heading>One price for each student, once a year</Heading>
            <ul>
              {INCLUDED.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>Setup and GST are shown separately, so you see the full amount before you decide.</p>
          </div>
          <div className="sum" ref={this.box}>
            <label htmlFor="students">How many students do you have?</label>
            <output htmlFor="students" aria-live="off">
              {students.toLocaleString("en-IN")}
            </output>
            <input
              id="students"
              type="range"
              min="100"
              max="3000"
              step="10"
              value={students}
              onChange={this.pick}
            />
            <WhatsApp
              message={`Hello, I would like a price for ${SITE.name}. My school has about ${students.toLocaleString("en-IN")} students.`}
            >
              Get my price on WhatsApp
            </WhatsApp>
            <p>We reply within one working day.</p>
          </div>
        </div>
      </section>
    );
  }
}
