import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

import axios from 'axios';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

const ListTables = () => {
	const [tables, setTables] = useState([]);
	const [notAvailableTable, setNotAvailableTable] = useState([]);
	const _csrf = $('meta[name="csrf"]').attr('content');

	useEffect(() => {
		const callData = async () => {
			const { data } = await axios.get('/api/tables', { headers: { 'CSRF-Token': _csrf } })

			const resTables = data.map((item, index) => {
				return (
					<tr key={index}>
						<td>
							<NavLink to={'/tables/edit/' + item._id} className="btn btn-primary"><FontAwesomeIcon icon={faEdit} /></NavLink>
							<NavLink style={{ marginLeft: 10 }} to={'/api/tables/remove/' + item._id} className="btn btn-danger"><FontAwesomeIcon icon={faTrash} /></NavLink>
						</td>
						<td>{item.name}</td>
						<td>{item.access_code}</td>
					</tr>
				)
			});

			setTables(resTables);

			const tablesNotAvailableApi = await axios.get('/api/tables/not-available', { headers: { 'CSRF-Token': _csrf } })

			const resTablesNotAvailable = tablesNotAvailableApi.data.map((item, index) => {
				return (
					<tr>
						<td>{item.name}</td>
						<td>{item.access_code}</td>
					</tr>
				)
			});

			setNotAvailableTable(resTablesNotAvailable);
		}

		callData();
	}, [])

	return (
		<div className="main-app">
			<h2>Tavoli</h2>
			<p>Qui potrai inserire i vari tavoli del tuo locale e inserigli un codice di sicurezza che il cliente dovrà inserire nell'app per poter completare l'ordine.</p>

			<hr/>

			<NavLink to="/tables/add" className="btn btn-success mb-3">Aggiungi un nuovo tavolo</NavLink>

			<h3>Tavoli Disponibili</h3>
			<table className="tbl-d mb-0">
				<thead className="thd-d">
					<tr>
						<th style={{ width: 170 }}></th>
						<th>Nome</th>
						<th>Codice di Sicurezza</th>
					</tr>
				</thead>
				<tbody>
					{tables}
				</tbody>
			</table>
			
			<hr/>

			<h3>Tavoli Non disponibili</h3>
			<table className="tbl-d">
				<thead className="thd-d">
					<tr>
						<th>Nome</th>
						<th>Codice di Sicurezza</th>
					</tr>
				</thead>
				<tbody>
					{notAvailableTable}
				</tbody>
			</table>
		</div>
	)
}

export default ListTables;