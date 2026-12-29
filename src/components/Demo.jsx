import { Component } from "react";
import { SITE } from "../site";
import { Heading, Seen } from "./Motion";
import WhatsApp, { DEMO_MESSAGE } from "./WhatsApp";

const [, PHONE] = SITE.whatsapp.match(/^91(\d{10})$/) ?? [];

/** Shows the message that WhatsApp will open with. Nothing is stored here. */
export default class Demo extends Component {
  render() {
    return (
      <section className="band is-coral" data-color="coral" id="demo">
        <div className="wrap demo">
          <div>
            <Heading>See it with your own fees and classes in mind</Heading>
            <p>
              We show you the office, teacher and parent logins and answer your questions. You don’t
              need to prepare anything.
            </p>
            <p className="demo-mail">
              Prefer email? Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          </div>
          <Seen className="slide chat" at={0.3}>
            <p className="chat-label">Your message is ready to send</p>
            <p className="chat-message">{DEMO_MESSAGE}</p>
            <WhatsApp>Message us on WhatsApp</WhatsApp>
            {PHONE ? (
              <p className="chat-number">
                Or save our number: +91 {PHONE.slice(0, 5)} {PHONE.slice(5)}
              </p>
            ) : null}
          </Seen>
        </div>
      </section>
    );
  }
}
