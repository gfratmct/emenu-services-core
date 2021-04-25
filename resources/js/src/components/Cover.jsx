import React from "react";

const Cover = (props) => {
	const navbarHeight = -56;

	return (
		<div className="cover clearfix" style={{
			marginTop: navbarHeight
		}}>
			<div className="cover-caption">
				<div className="cover-copy">
					{props.children}
				</div>
			</div>
		</div>
	);
}

export default Cover;
