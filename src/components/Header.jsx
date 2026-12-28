import { Component } from "react";
import Logo from "./Logo";
import { SITE } from "../site";

export default class Header extends Component {
  render() {
    return (
      <header className="top">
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
        <a className="button" href="#demo">
          Book a demo
        </a>
      </header>
    );
  }
}
