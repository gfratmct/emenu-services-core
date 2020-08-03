import React from "react";

export default class Cover extends React.Component {
  constructor() {
    super();

    this.state = {
      navbarHeight: -56
    }
  }
	render() {
		return (
      <div className="cover clearfix" style={{
        marginTop: this.state.navbarHeight
      }}>
        <div className="cover-caption">
          <div className="cover-copy">
            { this.props.children }
          </div>
        </div>
      </div>
		);
	}
}
