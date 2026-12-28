import { Component } from "react";
import { SITE } from "../site";
import { Heading, Seen } from "./Motion";

const FIELDS = [
  { id: "name", label: "Your name", autoComplete: "name" },
  { id: "school", label: "School and city", autoComplete: "organization" },
  { id: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { id: "students", label: "Number of students", type: "number", min: 1 },
];

/** Opens the visitor’s own email app with the message filled in. Nothing is stored here. */
export default class Demo extends Component {
  constructor(props) {
    super(props);
    this.state = { name: "", school: "", phone: "", students: "", opened: false, copied: false };
  }

  getMessage() {
    return FIELDS.map(({ id, label }) => `${label}: ${this.state[id]}`).join("\n");
  }

  send = (event) => {
    event.preventDefault();
    const subject = `Demo of ${SITE.name} for ${this.state.school}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(this.getMessage())}`;
    this.setState({ opened: true });
  };

  copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      this.setState({ copied: true });
    } catch {
      this.setState({ copied: false });
    }
  };

  render() {
    const { opened, copied } = this.state;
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
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <button type="button" onClick={this.copy}>
                {copied ? "Copied" : "Copy"}
              </button>
            </p>
            {SITE.whatsapp ? (
              <a
                className="button"
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`I would like a demo of ${SITE.name}.`)}`}
              >
                Message us on WhatsApp
              </a>
            ) : null}
          </div>
          <Seen as="form" className="slide" at={0.2} onSubmit={this.send}>
            {FIELDS.map(({ id, label, type = "text", ...rest }) => (
              <label key={id}>
                {label}
                <input
                  {...rest}
                  type={type}
                  name={id}
                  required
                  value={this.state[id]}
                  onChange={(event) => this.setState({ [id]: event.target.value })}
                />
              </label>
            ))}
            <button className="button" type="submit">
              Book a demo
            </button>
            <p role="status">
              {opened
                ? `Your email app should be open with the message ready. Press send there. If nothing opened, write to ${SITE.email}.`
                : "This opens your email app with the details filled in."}
            </p>
          </Seen>
        </div>
      </section>
    );
  }
}
