import React from "react";

const Service = (props) => {
	return (
		<div className="service-card">
			<div className="row">
				{ /* img */}
				<div className="col-3">
					<img className="service-card-img" src={props.image} alt={props.desc} />
				</div>
				{ /* body */}
				<div className="col-9">
					<div className="service-card-body">
						<h3 className="title-card">{props.title}</h3>
						<p className="desc-card">{props.text}</p>
						<p className="price-card">A partire da: <span>{props.price} euro</span>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Service;