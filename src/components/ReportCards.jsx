import { Component } from "react";
import { Heading, Seen } from "./Motion";

const CARDS = [
  {
    id: "cbse",
    name: "CBSE-style card",
    alt: "Sample CBSE-style report card for Class 6 with two terms of marks and grades",
  },
  {
    id: "msb",
    name: "Maharashtra State Board card",
    alt: "Sample Maharashtra State Board progress card in Marathi",
  },
];

export default class ReportCards extends Component {
  constructor(props) {
    super(props);
    this.state = { front: "msb" };
  }

  // the card leans towards the mouse
  lean = (event) => {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    card.style.setProperty("--y", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  rest = (event) => {
    event.currentTarget.style.setProperty("--x", 0);
    event.currentTarget.style.setProperty("--y", 0);
  };

  render() {
    return (
      <section className="band is-green" data-color="green" id="report-cards">
        <div className="wrap reports">
          <div className="reports-text">
            <Heading>Report cards parents can read</Heading>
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
          <Seen className="reports-cards">
            {CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                className={`paper ${this.state.front === card.id ? "is-front" : ""}`}
                aria-label={`Bring the ${card.name} to the front`}
                aria-pressed={this.state.front === card.id}
                onClick={() => this.setState({ front: card.id })}
                onPointerMove={this.lean}
                onPointerLeave={this.rest}
              >
                <img
                  src={`/images/card-${card.id}.webp`}
                  width="1100"
                  height="1554"
                  alt={card.alt}
                />
              </button>
            ))}
          </Seen>
        </div>
      </section>
    );
  }
}
