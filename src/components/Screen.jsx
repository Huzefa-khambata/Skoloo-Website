import { Component } from "react";

/**
 * A screenshot with its own version for phones: "fees" also needs "fees-phone".
 * A wide screen would be too small to read there, or cut off.
 */
export default class Screen extends Component {
  render() {
    const { name, size, phone, className, alt = "" } = this.props;
    return (
      <picture>
        <source
          media="(max-width: 600px)"
          srcSet={`/images/${name}-phone.webp`}
          width={phone[0]}
          height={phone[1]}
        />
        <img
          className={className}
          src={`/images/${name}.webp`}
          width={size[0]}
          height={size[1]}
          alt={alt}
        />
      </picture>
    );
  }
}
