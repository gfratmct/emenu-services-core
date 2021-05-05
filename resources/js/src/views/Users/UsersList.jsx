import React, { useState, useEffect } from "react";
import { NavLink } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

import axios from "axios";

const UsersList = () => {
	const [data, setData] = useState([]);
	const _csrf = $('meta[name="csrf"]').attr('content');

	/**
	 * handleLogin
	 * 
	 * Calling when form in submitted 
	 * and send data to server for 
	 * login user
	 * 
	 * @param {Event} e 
	 */
	useEffect(() => {
		const callData = async () => {
			const { data } = await axios.get("/api/admin/user/all", {
				headers: {
					'CSRF-Token': _csrf
				}
			});

			let usersList = data.map((item) => {
				return (
					<tr key={item._id}>
						<td>
							<NavLink to={'/admin/users/edit/' + item._id} className="btn btn-primary"><FontAwesomeIcon icon={faEdit} /></NavLink>
							<NavLink style={{ marginLeft: 10 }} to={'/api/admin/user/delete/' + item._id} className="btn btn-danger"><FontAwesomeIcon icon={faTrash} /></NavLink>
							</td>
						<td>{item.name}</td>
						<td>{item.surname}</td>
						<td>{item.email}</td>
						<td>{item.token}</td>
						<td>{item.isAdmin ? 'SI' : 'NO'}</td>
					</tr>
				)
			})

			setData(usersList);
		}

		callData();
	}, []);

	return (
		<div className="main-app">
			<h2>Utenti</h2>

			<hr/>
			
			<NavLink to="/admin/users/add" className="btn btn-success mb-3">Aggiungi un nuovo utente</NavLink>
			
			<table className="tbl-d">
				<thead className="thd-d">
					<tr>
						<th style={{ width: 170 }}></th>
						<th>Nome</th>
						<th>Cognome</th>
						<th>Email</th>
						<th>Token</th>
						<th>Admin</th>
					</tr>
				</thead>
				<tbody>
					{data}
				</tbody>
			</table>
		</div>
	);
}

export default UsersList;