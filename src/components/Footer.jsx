import { Component } from "react";
import Logo from "./Logo";
import { SITE } from "../site";

export default class Footer extends Component {
  render() {
    return (
      <footer className="foot wrap">
        <span className="brand">
          <Logo />
          {SITE.name}
        </span>
        <p>
          Made by <a href="https://hmktech.in">{SITE.company}</a> in {SITE.city}.
        </p>
        <p>
          © {new Date().getFullYear()} {SITE.company}
        </p>
      </footer>
    );
  }
}
