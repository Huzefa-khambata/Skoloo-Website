import LegalPage from "../components/LegalPage";
import { SITE } from "../site";
import { start } from "../start";

const { name, company, city, email } = SITE;

const PARTS = [
  {
    title: "Who we are",
    body: [
      `${name} is school software made by ${company} in ${city}, India. “We” on this page means ${company}.`,
      "This page has two parts: what happens when you visit this website, and what happens to the information a school keeps in the software.",
    ],
  },
  {
    title: "When you visit this website",
    body: [
      "We don’t use cookies, adverts or visitor tracking here, and there are no forms that store what you type.",
      "Like any website, the company that hosts it may keep basic technical records for security, such as your IP address and the time of your visit.",
    ],
  },
  {
    title: "When you contact us",
    body: [
      "If you message us on WhatsApp or write to us, we see your number or email address and what you wrote. We use it to answer you, arrange a demo and send a price.",
      "We don’t sell it or use it to advertise other products. WhatsApp and your email provider also handle the message under their own privacy policies.",
    ],
  },
  {
    title: `What a school keeps in ${name}`,
    body: ["A school that uses the software can keep:"],
    list: [
      "Student details, such as name, class, admission number, date of birth and blood group",
      "Parents’ and guardians’ names, phone numbers and email addresses",
      "Attendance, marks, results, leave requests and certificates",
      "Fees, payments and receipts",
      "Staff names, contact details, classes and leave",
    ],
  },
  {
    title: "Who is in charge of that information",
    body: [
      "The school is. It decides what to collect, why, and who may see it, and it is the school’s job to get any permission it needs from parents. We keep and process the information for the school, so that the software works.",
      "We don’t sell it, show adverts to children, or use it for anything other than running and supporting the software for that school.",
    ],
  },
  {
    title: "How it is kept apart and protected",
    body: [
      "Each school has its own database. People log in with their own account and see what their role allows. A parent sees only their own child.",
      "No system is perfectly safe. If we find that someone reached a school’s information without permission, we will tell that school as soon as we can.",
    ],
  },
  {
    title: "Other companies involved",
    body: ["The software uses a few other companies, and each gets only what its job needs:"],
    list: [
      "Razorpay takes online fee payments. Card, UPI and bank details go to Razorpay, and we don’t store them.",
      "An email company, currently Brevo, delivers receipts and other messages.",
      "A hosting company runs the servers and the database.",
    ],
  },
  {
    title: "How long it is kept",
    body: [
      `Messages to us are kept for as long as we need them to deal with your enquiry. Information in the software is kept for as long as the school uses ${name}. When a school leaves, it can ask us for a copy of its data and then ask us to delete it. Some records may have to be kept longer if the law requires it.`,
    ],
  },
  {
    title: "Seeing, correcting or deleting information",
    body: [
      "Parents, students and staff should ask their school first, because the school controls those records. If the school needs our help, we will help it.",
      "If you contacted us directly, write to us and we will show you, correct or delete what we have about you.",
    ],
  },
  {
    title: "Changes and questions",
    body: [
      "If we change this page, we will change the date at the top. Schools that use the software will be told about important changes.",
    ],
    contact: `For questions or complaints about privacy, write to`,
  },
];

start(
  <LegalPage
    title="Privacy policy"
    intro="What we see, what a school keeps in the software, and who is responsible for it."
    color="green"
    email={email}
    parts={PARTS}
  />,
);
