import React from "react";
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
	const handleFixPhone = () => {
		$('.navbar').toggleClass('xjabr-bg-dark')
	}

	return (
		<div className="sidebar">
			<h3>LAZWEB E-Menu</h3>

			<hr/>

			<ul className="sidebar-lists">
				<li className="sidebar-item">
					<NavLink to="/">Dashboard</NavLink>
				</li>
				<li className="sidebar-item">
					<NavLink to="/products">Prodotti</NavLink>
				</li>
				<li className="sidebar-item">
					<NavLink to="/categories">Categorie</NavLink>
				</li>
				<li className="sidebar-item">
					<NavLink to="/tables">Tavoli</NavLink>
				</li>
				<li className="sidebar-item">
					<NavLink to="/orders">Ordini</NavLink>
				</li>
				<li className="sidebar-item">
					<NavLink to="/services">Servizi</NavLink>
				</li>
			</ul>
		</div>
	);
}

export default Sidebar ;