import React from "react";

// components

export default class Focus extends React.Component {
	render() {
		return (
      <div className="answer">
        { this.props.children }
      </div>
		);
	}
}
