import React from "react";

const Navbar = () => {
	const handleFixPhone = () => {
		$('.navbar').toggleClass('xjabr-bg-dark')
	}

	return (
		<>
			<nav id="navbar" className="navbar navbar-expand-lg navbar-dark bg-dark">
				<div className="container">
					<a className="navbar-brand" href="/">
						Home
            </a>
					<button
						className="navbar-toggler"
						type="button"
						data-toggle="collapse"
						data-target="#navbarSupportedContent"
						aria-controls="navbarSupportedContent"
						aria-expanded="false"
						aria-label="Toggle navigation"
						onClick={handleFixPhone}
					>
						<span className="navbar-toggler-icon"></span>
					</button>

					<div className="collapse navbar-collapse" id="navbarSupportedContent">
						<ul className="navbar-nav mr-auto">
							<li className="nav-item">
								<a className="nav-link" href="/products">
									Prodotti
                  </a>
							</li>
							<li className="nav-item">
								<a className="nav-link" href="/ordini">
									Ordini
                  </a>
							</li>
							<li className="nav-item">
								<a className="nav-link" href="/tables">
									Tavoli
                  </a>
							</li>
							<li className="nav-item">
								<a className="nav-link" href="/categorie">
									Categorie
                  </a>
							</li>
						</ul>
					</div>
				</div>
			</nav>
		</>
	);
}

export default Navbar;