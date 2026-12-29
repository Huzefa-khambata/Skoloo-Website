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
  constructor(props) {
    super(props);
    this.state = { heroColor: "white" };
  }

  // a link from another page, like /#price, arrives before that part exists
  componentDidMount() {
    const { hash } = window.location;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }

  render() {
    return (
      <>
        <a className="skip" href="#main">
          Skip to the page
        </a>
        <Header heroColor={this.state.heroColor} />
        <main id="main">
          <Books onColor={(heroColor) => this.setState({ heroColor })} />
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
