import React from 'react';
import axios from 'axios';

export default class ListTables extends React.Component {
	constructor() {
		super();

		this.state = {
			tables: [],
			notAvailableTable: [],
			_csrf: $('meta[name="csrf"]').attr('content')
		}
	}

	async componentDidMount() {
		// load tables available
		const { data } = await axios.get('/api/tables', { headers: { 'CSRF-Token': this.state._csrf } })

		const tables = data.map((item, index) => {
			return (
				<tr>
					<td>{item.name}</td>
					<td>{item.access_code}</td>
					<td style={{ textAlign: 'right' }}><a href={'/tables/edit/' + item._id} className="btn btn-primary">Modifica</a><a style={{ marginLeft: 10 }} href={'/api/tables/remove/' + item._id} className="btn btn-danger">Elimina</a></td>
				</tr>
			)
		});

		this.setState({ tables: tables });

		const tablesNotAvailableApi = await axios.get('/api/tables/not-available', { headers: { 'CSRF-Token': this.state._csrf } })

		const tablesNotAvailable = tablesNotAvailableApi.data.map((item, index) => {
			return (
				<tr>
					<td>{item.name}</td>
					<td>{item.access_code}</td>
				</tr>
			)
		});

		this.setState({ notAvailableTable: tablesNotAvailable });
	}

	render() {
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
						{this.state.tables}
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
						{this.state.notAvailableTable}
					</tbody>
				</table>
			</div>
		)
	}
}