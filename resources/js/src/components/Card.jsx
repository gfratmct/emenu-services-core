import React from "react";

const Card = (props) => {
	return (
		<div className="card">
			<div className="img-card">
				<img src={props.image} alt={props.title} className="img-card-t" />
			</div>
			<div className="card-body">
				<h3>{props.title}</h3>
				<p>{props.text}</p>
				<a className="xjabr-btn xjabr-btn-outline-dark" href={props.link}>{props.textLink}</a>
			</div>
			{ props.children}
		</div>
	);
}

export default Card;