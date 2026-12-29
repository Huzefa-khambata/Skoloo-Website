import { Component } from "react";
import { PALE } from "../colors";
import { SITE } from "../site";
import Footer from "./Footer";
import Header from "./Header";
import { Heading } from "./Motion";

const idOf = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z ]/g, "")
    .trim()
    .replace(/ +/g, "-");

/** The privacy policy and the terms: a list of parts beside the text. */
export default class LegalPage extends Component {
  render() {
    const { title, intro, color, email, parts } = this.props;
    return (
      <>
        <a className="skip" href="#main">
          Skip to the page
        </a>
        <Header heroColor={color} />
        <main id="main">
          <section className="legal-top" data-color="hero" style={{ backgroundColor: PALE[color] }}>
            <div className="wrap">
              <Heading as="h1">{title}</Heading>
              <p>{intro}</p>
              <p className="legal-date">Last changed on {SITE.legalDate}</p>
            </div>
          </section>
          <section className="wrap legal">
            <nav aria-label="On this page">
              <ol>
                {parts.map((part) => (
                  <li key={part.title}>
                    <a href={`#${idOf(part.title)}`}>{part.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div>
              {parts.map((part) => (
                <section key={part.title} id={idOf(part.title)}>
                  <h2>{part.title}</h2>
                  {part.body?.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                  {part.list ? (
                    <ul>
                      {part.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  {part.contact ? (
                    <p>
                      {part.contact} <a href={`mailto:${email}`}>{email}</a>.
                    </p>
                  ) : null}
                </section>
              ))}
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  }
}
