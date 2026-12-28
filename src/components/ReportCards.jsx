import { Component } from "react";

export default class ReportCards extends Component {
  render() {
    return (
      <section className="band is-green" id="report-cards">
        <div className="wrap reports">
          <div className="reports-text">
            <h2>Report cards parents can read</h2>
            <p>
              CBSE-style and Maharashtra State Board layouts, in English and मराठी, with your
              school’s name and colour. Each card shows how the child’s own marks moved between
              terms, and never compares them with other children.
            </p>
            <p className="soon">
              <strong>Coming soon.</strong> The design is ready, and we are connecting it to real
              marks now. Ask to see it in the demo.
            </p>
          </div>
          <div className="reports-cards">
            <img
              className="paper"
              src="/images/card-cbse.webp"
              width="1100"
              height="1554"
              loading="lazy"
              alt="Sample CBSE-style report card for Class 6 with two terms of marks and grades"
            />
            <img
              className="paper"
              src="/images/card-msb.webp"
              width="1100"
              height="1554"
              loading="lazy"
              alt="Sample Maharashtra State Board progress card in Marathi"
            />
          </div>
        </div>
      </section>
    );
  }
}
