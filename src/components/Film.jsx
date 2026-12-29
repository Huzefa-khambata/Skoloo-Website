import { Component, createRef } from "react";

/**
 * A button that opens the 30-second film over the page. The film is only downloaded after a
 * click: the tall one on an upright phone, the wide one everywhere else.
 */
export default class Film extends Component {
  constructor(props) {
    super(props);
    this.state = { film: "" };
    this.dialog = createRef();
  }

  open = () => {
    const upright = window.matchMedia("(orientation: portrait) and (max-width: 860px)").matches;
    this.setState({ film: upright ? "tall" : "wide" });
    this.dialog.current.showModal();
  };

  close = () => this.dialog.current.close();

  // the dark part around the film closes it too
  closeOutside = (event) => {
    if (event.target === this.dialog.current) this.close();
  };

  render() {
    const { film } = this.state;
    return (
      <>
        <button type="button" className="button is-quiet film-button" onClick={this.open}>
          <svg viewBox="0 0 12 14" aria-hidden="true">
            <path d="M1.5 1.3v11.4L11 7z" />
          </svg>
          Watch the 30-second film
        </button>
        <dialog
          ref={this.dialog}
          className="film"
          aria-label="Film about the school software, 30 seconds"
          onClick={this.closeOutside}
          onClose={() => this.setState({ film: "" })}
        >
          {film ? (
            <video
              key={film}
              className={`is-${film}`}
              src={`/film/school-day-${film}.mp4`}
              controls
              autoPlay
              playsInline
            />
          ) : null}
          <button type="button" className="film-close" onClick={this.close} aria-label="Close" />
        </dialog>
      </>
    );
  }
}
