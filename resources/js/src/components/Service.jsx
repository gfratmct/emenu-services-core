import React from "react";

export default class Service extends React.Component {
	render() {
		return (
      <div className="service-card">
        <div className="row">
          { /* img */}
          <div className="col-3">
            <img className="service-card-img" src={ this.props.image } alt={ this.props.desc } />
          </div>
          { /* body */}
          <div className="col-9">
            <div className="service-card-body">
              <h3 className="title-card">{ this.props.title }</h3>
              <p className="desc-card">{ this.props.text }</p>
              <p className="price-card">A partire da: <span>{ this.props.price } euro</span>
              </p>
            </div>
          </div>
        </div>
      </div>
		);
	}
}
