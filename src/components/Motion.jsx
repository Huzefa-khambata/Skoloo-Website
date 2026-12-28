import { Component, createRef } from "react";
import { canMove, onSeen } from "../motion";

/** Adds the class "is-seen" when it scrolls into view. The movement itself is in motion.css. */
export class Seen extends Component {
  constructor(props) {
    super(props);
    this.state = { seen: !canMove };
    this.box = createRef();
  }

  componentDidMount() {
    this.stop = onSeen(this.box.current, () => this.setState({ seen: true }), this.props.at);
  }

  componentWillUnmount() {
    this.stop();
  }

  render() {
    const { as: Tag = "div", className = "", at, ...rest } = this.props;
    void at;
    return (
      <Tag
        {...rest}
        ref={this.box}
        className={`${className} ${this.state.seen ? "is-seen" : ""}`.trim()}
      />
    );
  }
}

/** A heading whose words land one after another, like books put on a shelf. */
export class Heading extends Component {
  render() {
    const { as = "h2", children } = this.props;
    const text = [].concat(children).join("");
    return (
      <Seen as={as} className="words" at={0.5}>
        {text.split(" ").map((word, index) => [
          index ? " " : null,
          <span key={index} style={{ "--i": index }}>
            {word}
          </span>,
        ])}
      </Seen>
    );
  }
}
