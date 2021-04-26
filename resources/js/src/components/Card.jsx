import React from "react";
import { NavLink } from 'react-router-dom';

const Card = (props) => {
	return (
		<div className="card">
			<div className="img-card">
				<img src={props.image} alt={props.title} className="img-card-t" />
			</div>
			<div className="card-body">
				<h3>{props.title}</h3>
				<p>{props.text}</p>
				<NavLink className="xjabr-btn xjabr-btn-outline-dark" to={props.link}>{props.textLink}</NavLink>
			</div>
			{ props.children}
		</div>
	);
}

export default Card;