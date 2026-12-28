import { Component } from "react";
import { Heading } from "./Motion";

const QUESTIONS = [
  [
    "Where does the fee money go?",
    "Online payments run through Razorpay on an account in your school’s name. Razorpay charges its own fee for each payment.",
  ],
  [
    "Do parents have to pay online?",
    "No. The office can record cash and other payments too, and both appear in the same list with a receipt.",
  ],
  [
    "Do we need to install anything?",
    "No. It works in the browser on a computer or phone, for the office, teachers and parents.",
  ],
  [
    "Can other schools see our data?",
    "No. Each school gets its own database and its own web address.",
  ],
  [
    "Who can see what?",
    "The office, the head, teachers and parents each have their own login. A parent sees only their own child.",
  ],
];

export default class Questions extends Component {
  render() {
    return (
      <section className="band questions" id="questions">
        <div className="wrap">
          <Heading>What schools ask first</Heading>
          <div>
            {QUESTIONS.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    );
  }
}
