import { Component } from "react";
import Header from "./components/Header";
import Books from "./components/Books";
import Payment from "./components/Payment";
import Approvals from "./components/Approvals";
import ReportCards from "./components/ReportCards";
import Pricing from "./components/Pricing";
import Questions from "./components/Questions";
import Demo from "./components/Demo";
import Footer from "./components/Footer";

export default class App extends Component {
  render() {
    return (
      <>
        <a className="skip" href="#main">
          Skip to the page
        </a>
        <Header />
        <main id="main">
          <Books />
          <Payment />
          <Approvals />
          <ReportCards />
          <Pricing />
          <Questions />
          <Demo />
        </main>
        <Footer />
      </>
    );
  }
}
