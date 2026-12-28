import { Component, createRef } from "react";
import { Heading, Seen } from "./Motion";
import { canMove, onSeen } from "../motion";

const REQUESTS = [
  ["Fee discounts", "The balance changes only after a yes."],
  ["Exam results", "Parents see them only after they are approved."],
  ["Teacher leave", "With the dates, the reason and who asked."],
  ["Transfer certificates", "Printed with a number once approved."],
];

// what happens on the screen, and after how many milliseconds
const SCRIPT = [
  ["tap-row", 700],
  ["open", 1300],
  ["tap-approve", 3300],
  ["done", 4000],
];

/** Plays one approval from start to end, once, on the real screens. */
export default class Approvals extends Component {
  constructor(props) {
    super(props);
    this.state = { now: canMove ? "list" : "open" };
    this.screen = createRef();
    this.timers = [];
  }

  componentDidMount() {
    this.stop = onSeen(this.screen.current, this.play, 0.6);
  }

  componentWillUnmount() {
    this.stop();
    this.timers.forEach(clearTimeout);
  }

  play = () => {
    this.timers = SCRIPT.map(([now, after]) => setTimeout(() => this.setState({ now }), after));
  };

  render() {
    return (
      <section className="band">
        <div className="wrap approvals">
          <Heading>Nothing important happens without the head’s yes</Heading>
          <div
            className="screen"
            data-now={this.state.now}
            ref={this.screen}
            role="img"
            aria-label="Approvals page: the head opens a ₹3,000 fee discount and approves it"
          >
            <img src="/images/approvals-before.webp" width="1500" height="844" alt="" />
            <img
              className="is-after"
              src="/images/approvals-after.webp"
              width="1500"
              height="844"
              alt=""
            />
            <i className="tap" />
            <div className="screen-panel">
              <img src="/images/approvals-panel.webp" width="900" height="1080" alt="" />
              <i className="tap" />
            </div>
          </div>
          <Seen as="dl" className="rise">
            {REQUESTS.map(([title, text], index) => (
              <div key={title} style={{ "--i": index }}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </Seen>
        </div>
      </section>
    );
  }
}
