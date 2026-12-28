import { Component } from "react";
import { SITE } from "../site";
import { Heading } from "./Motion";
import { canMove } from "../motion";

const LANDED = 1350; // the last book is on the shelf, in milliseconds

const BOOKS = [
  {
    id: "office",
    title: "Office",
    line: "Fees, students and records",
    points: [
      "See who has paid, who owes and how much, for every student.",
      "Collect cash or online payments against each fee and print the receipt.",
      "Keep admissions, classes, timetables and notices in the same place.",
    ],
    image: "fees",
    size: [1600, 844],
    alt: "Fee page listing each student with the amount paid, the balance and the due date",
  },
  {
    id: "teachers",
    title: "Teachers",
    line: "Attendance, marks and leave",
    points: [
      "Everyone starts as present, so marking a class takes a few clicks.",
      "Enter exam marks on one sheet, with the class average worked out.",
      "Ask for leave and see the answer without visiting the office.",
    ],
    image: "attendance",
    size: [1500, 891],
    alt: "Attendance page for Class 5 A with present, absent and leave for each student",
  },
  {
    id: "parents",
    title: "Parents",
    line: "One login for their child",
    points: [
      "See attendance, approved results, notices and exam dates.",
      "Pay any amount towards the fees and get the receipt by email.",
      "It opens in the phone’s browser. There is nothing to install.",
    ],
    image: "parent",
    second: "parent-fees",
    size: [640, 1385],
    alt: "Parent’s phone showing fees left to pay and the attendance calendar",
    secondAlt: "Parent’s phone showing the fee breakdown and the pay fees button",
  },
];

/** The logo’s three books, full size. Opening one shows that part of the software. */
export default class Books extends Component {
  constructor(props) {
    super(props);
    this.state = { open: canMove ? "" : BOOKS[0].id };
  }

  // the books land first, then the top one opens
  componentDidMount() {
    if (!canMove) return;
    this.timer = setTimeout(() => {
      // someone already reading further down should not have the page move under them
      if (window.scrollY < window.innerHeight / 2) this.setState({ open: BOOKS[0].id });
    }, LANDED);
  }

  componentWillUnmount() {
    clearTimeout(this.timer);
  }

  toggle = (id) => {
    clearTimeout(this.timer);
    this.setState(({ open }) => ({ open: open === id ? "" : id }));
  };

  renderBook(book) {
    const open = this.state.open === book.id;
    const [width, height] = book.size;
    return (
      <section key={book.id} className={`book is-${book.id} ${open ? "is-open" : ""}`}>
        <h2>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`book-${book.id}`}
            onClick={() => this.toggle(book.id)}
          >
            <span className="book-title">{book.title}</span>
            <span className="book-line">{book.line}</span>
            <span className="book-sign" aria-hidden="true" />
          </button>
        </h2>
        <div className="book-inside" id={`book-${book.id}`} inert={!open}>
          <div>
            <div className={`book-pages ${book.second ? "has-phones" : ""}`}>
              <ul>
                {book.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="book-shots">
                <img
                  src={`/images/${book.image}.webp`}
                  width={width}
                  height={height}
                  alt={book.alt}
                />
                {book.second ? (
                  <img
                    src={`/images/${book.second}.webp`}
                    width={width}
                    height={height}
                    alt={book.secondAlt}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  render() {
    return (
      <div className="hero wrap">
        <div className="hero-text">
          <Heading as="h1">Your whole school, on one shelf</Heading>
          <div>
            <p>
              {SITE.name} is school software made in {SITE.city}. The office collects fees, teachers
              mark attendance and enter marks, and parents see it all and pay from their phone.
            </p>
            <p className="hero-actions">
              <a className="button" href="#demo">
                Book a demo
              </a>
              <a className="link" href="#price">
                From ₹{SITE.pricePerStudent} per student per year
              </a>
            </p>
          </div>
        </div>
        <div className="shelf">{BOOKS.map((book) => this.renderBook(book))}</div>
        <p className="note">Real screens from {SITE.name}, filled with made-up students.</p>
      </div>
    );
  }
}
