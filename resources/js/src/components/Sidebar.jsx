import React from "react";
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = () => {
	const { isAdmin } = useAuth();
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

				<hr/>

				{
					isAdmin ?
						<li className="sidebar-item">
							<NavLink to="/admin/users">Utenti</NavLink>
						</li>

					: null
				}
			</ul>
		</div>
	);
}

export default Sidebar ;