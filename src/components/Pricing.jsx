import { Component } from "react";
import { SITE } from "../site";

const rupees = (amount) => `₹${amount.toLocaleString("en-IN")}`;

export default class Pricing extends Component {
  constructor(props) {
    super(props);
    this.state = { students: 500 };
  }

  render() {
    const { students } = this.state;
    return (
      <section className="band" id="price">
        <div className="wrap pricing">
          <div>
            <h2>From {rupees(SITE.pricePerStudent)} per student per year</h2>
            <p>
              The final price depends on how many students you have and which parts your school will
              use. Setup is quoted separately, and you see the full amount before you decide.
            </p>
          </div>
          <div className="sum">
            <label htmlFor="students">
              Students in your school{" "}
              <output htmlFor="students">{students.toLocaleString("en-IN")}</output>
            </label>
            <input
              id="students"
              type="range"
              min="100"
              max="3000"
              step="50"
              value={students}
              onChange={(event) => this.setState({ students: Number(event.target.value) })}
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
