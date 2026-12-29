import { Component, createRef } from "react";
import { PALE } from "../colors";
import { SITE } from "../site";
import Film from "./Film";
import Screen from "./Screen";
import WhatsApp from "./WhatsApp";
import { Heading } from "./Motion";
import { canMove } from "../motion";

const LANDED = 1350; // the last book is on the shelf, in milliseconds

const BOOKS = [
  {
    id: "office",
    color: "green",
    title: "Office",
    line: "Fees, students and records",
    points: [
      "See who has paid, who owes and how much, for every student.",
      "Collect cash or online payments against each fee and print the receipt.",
      "Keep admissions, classes, timetables and notices in the same place.",
    ],
    image: "fees",
    size: [1600, 844],
    phone: [818, 1212],
    alt: "Fee page listing each student with the amount paid, the balance and the due date",
  },
  {
    id: "teachers",
    color: "coral",
    title: "Teachers",
    line: "Attendance, marks and leave",
    points: [
      "Everyone starts as present, so marking a class takes a few clicks.",
      "Enter exam marks on one sheet, with the class average worked out.",
      "Ask for leave and see the answer without visiting the office.",
    ],
    image: "attendance",
    size: [1500, 891],
    phone: [860, 1130],
    alt: "Attendance page for Class 5 A with present, absent and leave for each student",
  },
  {
    id: "parents",
    color: "yellow",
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
    const first = canMove ? null : BOOKS[0];
    this.state = {
      open: first?.id ?? "",
      color: first?.color ?? "white",
      before: "white", // the colour that the new one spreads over
      from: "50% 50%",
      turn: 0,
    };
    this.box = createRef();
  }

  // the books land first, then the top one opens
  componentDidMount() {
    this.props.onColor(this.state.color);
    if (!canMove) return;
    this.timer = setTimeout(() => {
      // someone already reading further down should not have the page move under them
      if (window.scrollY < window.innerHeight / 2) this.toggle(BOOKS[0].id);
    }, LANDED);
  }

  componentWillUnmount() {
    clearTimeout(this.timer);
  }

  /** Opens or closes a book. The page takes its colour, spreading from the book's plus sign. */
  toggle = (id) => {
    clearTimeout(this.timer);
    const page = this.box.current.getBoundingClientRect();
    const sign = this.box.current.querySelector(`.is-${id} .book-sign`).getBoundingClientRect();
    const from = `${sign.left + sign.width / 2 - page.left}px ${sign.top + sign.height / 2 - page.top}px`;
    const open = this.state.open === id ? "" : id;
    const color = BOOKS.find((book) => book.id === open)?.color ?? "white";
    this.setState((state) => ({
      open,
      color,
      before: state.color,
      from,
      turn: state.turn + 1,
    }));
    this.props.onColor(color);
    if (open) this.keepInView(open);
  };

  // when a book above closes, the opened one moves up: scroll so its title stays below the bar
  keepInView(id) {
    const books = [...this.box.current.querySelectorAll(".book")];
    const index = BOOKS.findIndex((book) => book.id === id);
    const closing = books
      .slice(0, index)
      .reduce((sum, book) => sum + book.querySelector(".book-inside").offsetHeight, 0);
    const top = books[index].getBoundingClientRect().top - closing;
    if (top < 80) window.scrollTo({ top: window.scrollY + top - 96 });
  }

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
                {book.phone ? (
                  <Screen name={book.image} size={book.size} phone={book.phone} alt={book.alt} />
                ) : (
                  <img
                    src={`/images/${book.image}.webp`}
                    width={width}
                    height={height}
                    alt={book.alt}
                  />
                )}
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
    const { color, before, from, turn } = this.state;
    return (
      <section
        className="hero-page"
        data-color="hero"
        ref={this.box}
        style={{ backgroundColor: PALE[before] }}
      >
        <div
          key={turn}
          className="hero-paint"
          aria-hidden="true"
          style={{ backgroundColor: PALE[color], "--from": from }}
        />
        <div className="hero wrap">
          <div className="hero-text">
            <Heading as="h1">Your whole school, on one shelf</Heading>
            <div>
              <p>
                {SITE.name} is school software made in {SITE.city}. The office collects fees,
                teachers mark attendance and enter marks, and parents see it all and pay from their
                phone.
              </p>
              <div className="hero-actions">
                <WhatsApp>Book a demo</WhatsApp>
                <Film />
                <a className="link" href="#price">
                  Get a price for your school
                </a>
              </div>
            </div>
          </div>
          <div className="shelf">{BOOKS.map((book) => this.renderBook(book))}</div>
          <p className="note">Real screens from {SITE.name}, filled with made-up students.</p>
        </div>
      </section>
    );
  }
}
