import { Component } from "react";
import Logo from "./Logo";
import WhatsApp from "./WhatsApp";
import { PHONE, SITE } from "../site";

export default class Footer extends Component {
  render() {
    return (
      <footer className="foot">
        <div className="wrap">
          <div className="foot-main">
            <div className="foot-about">
              <a className="brand" href="/">
                <Logo ink="#ffffff" />
                {SITE.name}
              </a>
              <p>School software for the office, teachers and parents.</p>
            </div>
            <nav aria-label="Pages">
              <h2>{SITE.name}</h2>
              <ul>
                <li>
                  <a href="/#report-cards">Report cards</a>
                </li>
                <li>
                  <a href="/#price">Price</a>
                </li>
                <li>
                  <a href="/#questions">Questions</a>
                </li>
                {SITE.loginUrl ? (
                  <li>
                    <a href={SITE.loginUrl}>Log in</a>
                  </li>
                ) : null}
              </ul>
            </nav>
            <div>
              <h2>Talk to us</h2>
              <ul>
                <li>
                  <WhatsApp className="">Book a demo on WhatsApp</WhatsApp>
                </li>
                <li>
                  <a href={`tel:+${SITE.whatsapp}`}>{PHONE}</a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
              </ul>
            </div>
            <nav aria-label="Legal">
              <h2>Legal</h2>
              <ul>
                <li>
                  <a href="/privacy/">Privacy policy</a>
                </li>
                <li>
                  <a href="/terms/">Terms of service</a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="foot-end">
            <p>
              © {new Date().getFullYear()} {SITE.company}
            </p>
            <p>
              Made by <a href="https://hmktech.in">{SITE.company}</a> in {SITE.city}
            </p>
          </div>
        </div>
      </footer>
    );
  }
}
