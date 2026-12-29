import LegalPage from "../components/LegalPage";
import { SITE } from "../site";
import { start } from "../start";

const { name, company, city, email } = SITE;

const PARTS = [
  {
    title: "What these terms cover",
    body: [
      `These terms are between you and ${company}, the maker of ${name}, in ${city}, India. They apply when you use this website or the ${name} software.`,
      "A school that buys the software also gets a written quote or agreement. If that says something different from this page, the quote or agreement counts.",
    ],
  },
  {
    title: "This website",
    body: [
      "The screens on this website are real, but the students, schools, marks and payments in them are made up. Parts marked “Coming soon” are not ready yet, and we don’t promise a date for them.",
      "Please don’t try to break, overload or get into parts of the website or software that are not meant for you.",
    ],
  },
  {
    title: "Demos and prices",
    body: [
      "A demo is free, and you don’t have to buy anything after it.",
      "The price depends on the number of students and the parts your school uses. Only a written quote from us is a final price. It shows setup and GST separately and says how long it is valid.",
    ],
  },
  {
    title: "Accounts",
    body: [
      "The school decides who gets a login and what they may see, and it should remove people who leave. Everyone should keep their password to themselves.",
      "If you think someone else has used your account, tell the school straight away. The school should then tell us.",
    ],
  },
  {
    title: "What the school is responsible for",
    list: [
      "Entering correct information, including fees, marks and attendance",
      "Having the right to collect and use the information of students, parents and staff",
      "Checking receipts, certificates and report cards before relying on them",
      "Using the software lawfully",
    ],
  },
  {
    title: "Fees paid by parents",
    body: [
      "Fees that parents pay online go to the school, through the school’s own Razorpay account. We are not a bank or a payment company, and we don’t hold this money.",
      "Questions about a fee, a refund or a wrong amount should go to the school. Razorpay’s own terms and charges also apply.",
    ],
  },
  {
    title: "What the school pays us",
    body: [
      "The quote or agreement says how much the school pays, when, and what happens at renewal, on cancellation or if a payment is late.",
    ],
  },
  {
    title: "The school’s data and our software",
    body: [
      `The information a school enters stays the school’s. The software, its design and the ${name} name belong to ${company}. A school may use them while its plan is active, but may not copy or resell them.`,
    ],
  },
  {
    title: "When something goes wrong",
    body: [
      "We work to keep the software running and correct, but we can’t promise that it will never stop or have a mistake. The internet, Razorpay, email and hosting are run by others, and we don’t control them.",
      "As far as the law allows, we are not responsible for losses that we could not reasonably have expected or prevented. Nothing here removes rights that the law gives you.",
    ],
  },
  {
    title: "Stopping",
    body: [
      "A school can stop using the software as its agreement says. We may pause an account that is used unlawfully, puts others at risk or is not paid for, and we will tell the school first where we can.",
      "When a school leaves, it can ask for a copy of its data.",
    ],
  },
  {
    title: "Law, changes and questions",
    body: [
      `Indian law applies to these terms, and the courts in ${city} deal with disputes. Please talk to us first, because most problems can be solved that way.`,
      "If we change this page, we will change the date at the top. Schools that use the software will be told about important changes.",
    ],
    contact: "For questions about these terms, write to",
  },
];

start(
  <LegalPage
    title="Terms of service"
    intro="The rules for using this website and the software, in plain words."
    color="yellow"
    email={email}
    parts={PARTS}
  />,
);
