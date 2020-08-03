import React from "react";

// components

export default class Card extends React.Component {
	render() {
		return (
      <div className="card">
        <div className="img-card">
          <img src={ this.props.image } alt={ this.props.title } className="img-card-t"/>
        </div>
        <div className="card-body">
          <h3>{ this.props.title }</h3>
          <p>{ this.props.text }</p>
          <a className="xjabr-btn xjabr-btn-outline-dark" href={ this.props.link }>{ this.props.textLink }</a>
        </div>
        { this.props.children }
      </div>
		);
	}
}
