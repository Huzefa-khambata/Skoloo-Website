import { Component, createRef } from "react";
import { Heading, Seen } from "./Motion";
import Screen from "./Screen";
import { canMove, onScrollPart } from "../motion";

const REQUESTS = [
  ["Fee discounts", "The balance changes only after a yes."],
  ["Exam results", "Parents see them only after they are approved."],
  ["Teacher leave", "With the dates, the reason and who asked."],
  ["Transfer certificates", "Printed with a number once approved."],
];

const PHONE = [860, 1040];

// what is on the screen, and from which part of the scroll
const SCRIPT = [
  ["list", 0],
  ["tap-row", 0.12],
  ["open", 0.26],
  ["tap-approve", 0.56],
  ["done", 0.72],
];

// going back up, nobody taps: the screen only goes back to how it was
const BACK = { "tap-row": "list", "tap-approve": "open" };

/** The section stays still while you scroll, and the scroll plays one approval, down and up. */
export default class Approvals extends Component {
  constructor(props) {
    super(props);
    this.state = { now: canMove ? "list" : "open" };
    this.box = createRef();
    this.part = 0;
  }

  componentDidMount() {
    this.stop = onScrollPart(this.box.current, this.follow);
  }

  componentWillUnmount() {
    this.stop();
  }

  follow = (part) => {
    if (part === this.part) return;
    const goingUp = part < this.part;
    this.part = part;
    const [step] = SCRIPT.findLast(([, from]) => part >= from);
    const now = (goingUp && BACK[step]) || step;
    if (now !== this.state.now) this.setState({ now });
  };

  render() {
    return (
      <section className="band">
        <div className="wrap approvals">
          <div className="approvals-track" ref={this.box}>
            <div className="approvals-pin">
              <Heading>Nothing important happens without the head’s yes</Heading>
              <div className="screen-room">
                <div
                  className="screen"
                  data-now={this.state.now}
                  role="img"
                  aria-label="Approvals page: the head opens a ₹3,000 fee discount and approves it"
                >
                  <Screen name="approvals-before" size={[1500, 844]} phone={PHONE} />
                  <Screen
                    className="is-after"
                    name="approvals-after"
                    size={[1500, 844]}
                    phone={PHONE}
                  />
                  <i className="tap" />
                  <div className="screen-panel">
                    <Screen name="approvals-panel" size={[900, 1080]} phone={PHONE} />
                    <i className="tap" />
                  </div>
                </div>
              </div>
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
