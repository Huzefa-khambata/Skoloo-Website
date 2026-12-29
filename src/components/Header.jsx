import { Component } from "react";
import Logo from "./Logo";
import { COLORS, PALE } from "../colors";
import { SITE } from "../site";
import WhatsApp from "./WhatsApp";

/** The bar at the top takes the colour of the part of the page that is under it. */
export default class Header extends Component {
  constructor(props) {
    super(props);
    this.state = { under: "hero" };
  }

  componentDidMount() {
    if (!("IntersectionObserver" in window)) return;
    this.observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) this.setState({ under: entry.target.dataset.color ?? "white" });
      },
      { rootMargin: "-40px 0px -100% 0px" }, // a thin line just inside the bar
    );
    document.querySelectorAll("main > section").forEach((part) => this.observer.observe(part));
    this.colorBrowser();
  }

  componentDidUpdate() {
    this.colorBrowser();
  }

  componentWillUnmount() {
    this.observer?.disconnect();
  }

  getColor() {
    const { under } = this.state;
    return under === "hero" ? PALE[this.props.heroColor] : COLORS[under];
  }

  // phones also colour the browser's own bar
  colorBrowser() {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", this.getColor());
  }

  render() {
    return (
      <header className="top" style={{ backgroundColor: this.getColor() }}>
        <a className="brand" href="#main">
          <Logo />
          {SITE.name}
        </a>
        <nav aria-label="Main">
          <a href="#report-cards">Report cards</a>
          <a href="#price">Price</a>
          <a href="#questions">Questions</a>
          {SITE.loginUrl ? <a href={SITE.loginUrl}>Log in</a> : null}
        </nav>
        <WhatsApp className={`button ${this.state.under === "hero" ? "is-quiet" : ""}`}>
          Book a demo
        </WhatsApp>
      </header>
    );
  }
}
