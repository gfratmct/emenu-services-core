import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ListTables = () => {
	const [tables, setTables] = useState([]);
	const [notAvailableTable, setNotAvailableTable] = useState([]);
	const _csrf = $('meta[name="csrf"]').attr('content');

	useEffect(() => {
		const callData = async () => {
			// load tables available
			const { data } = await axios.get('/api/tables', { headers: { 'CSRF-Token': _csrf } })

			const resTables = data.map((item, index) => {
				return (
					<tr key={index}>
						<td>{item.name}</td>
						<td>{item.access_code}</td>
						<td style={{ textAlign: 'right' }}><a href={'/tables/edit/' + item._id} className="btn btn-primary">Modifica</a><a style={{ marginLeft: 10 }} href={'/api/tables/remove/' + item._id} className="btn btn-danger">Elimina</a></td>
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
	})

	return (
		<div className="container mt-5">
			<a href="/tables/add" className="btn btn-success mb-3">Aggiungi un nuovo tavolo</a>

			<h3>Tavoli Disponibili</h3>
			<table className="tbl-d mb-5">
				<thead className="thd-d">
					<tr>
						<th>Nome</th>
						<th>Codice di Sicurezza</th>
						<th></th>
					</tr>
				</thead>
				<tbody>
					{tables}
				</tbody>
			</table>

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