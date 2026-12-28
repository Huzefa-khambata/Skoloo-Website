import { Component, createRef } from "react";
import { SITE } from "../site";
import { Heading } from "./Motion";
import { onSeen } from "../motion";

const rupees = (amount) => `₹${amount.toLocaleString("en-IN")}`;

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
      this.setState({ students: Math.round((100 + 400 * eased) / 5) * 5 });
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
            <Heading>{`From ${rupees(SITE.pricePerStudent)} per student per year`}</Heading>
            <p>
              The final price depends on how many students you have and which parts your school will
              use. Setup is quoted separately, and you see the full amount before you decide.
            </p>
          </div>
          <div className="sum" ref={this.box}>
            <label htmlFor="students">
              Students in your school{" "}
              <output htmlFor="students" aria-live="off">
                {students.toLocaleString("en-IN")}
              </output>
            </label>
            <input
              id="students"
              type="range"
              min="100"
              max="3000"
              step="5"
              value={students}
              onChange={this.pick}
            />
            <p>
              Starts at <strong>{rupees(students * SITE.pricePerStudent)}</strong> a year
            </p>
          </div>
        </div>
      </section>
    );
  }
}
