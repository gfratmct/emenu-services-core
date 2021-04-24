import React from "react";
import axios from 'axios';
import moment from 'moment';

// components

export default class ListOrders extends React.Component {
	constructor() {
		super();

		this.state = {
			orders: [],
			ordersChecked: [],
			ordersInProgress: [],
			date: moment().format('yyyy-MM-DD'),
			_csrf: $('meta[name="csrf"]').attr('content')
		};

		this.loadAll = this.loadAll.bind(this);
		this.editDate = this.editDate.bind(this);
	}

	/**
	 * handleLogin
	 * 
	 * Calling when form in submitted 
	 * and send data to server for 
	 * login user
	 * 
	 * @param {Event} e 
	 */
	async componentWillMount() {
		await this.loadAll(this.state.date)
	}

	async loadAll(date) {
		const orders = await axios.get("/api/orders", {
			headers: {
				'CSRF-Token': this.state._csrf
			},
			params: {
				date
			}
		})
		let ordersList = orders.data.map((item, index) => {
			return (
				<tr key={index}>
					<td>{item.tableinfo[0].name}</td>
					<td>€ {parseFloat(item.amount).toFixed(2)}</td>
					<td>{item.method}</td>
					<td style={{ textAlign: 'right' }}><a href={'/order/' + item._id} className="btn btn-primary">Guarda</a></td>
				</tr>
			)
		})
		this.setState({ orders: ordersList });

		const ordersCheckedApi = await axios.get("/api/orders/checked", {
			headers: {
				'CSRF-Token': this.state._csrf
			},
			params: {
				date
			}
		})
		let ordersChecked = ordersCheckedApi.data.map((item, index) => {
			return (
				<tr key={index}>
					<td>{item.tableinfo[0].name}</td>
					<td>€ {parseFloat(item.amount).toFixed(2)}</td>
					<td>{item.method}</td>
					<td style={{ textAlign: 'right' }}><a href={'/order/' + item._id} className="btn btn-primary">Guarda</a></td>
				</tr>
			)
		})
		this.setState({ ordersChecked: ordersChecked });

		const ordersDoingApi = await axios.get("/api/orders/doing", {
			headers: {
				'CSRF-Token': this.state._csrf
			},
			params: {
				date
			}
		})
		let ordersDoing = ordersDoingApi.data.map((item, index) => {
			return (
				<tr key={index}>
					<td>{item.tableinfo[0].name}</td>
					<td>€ {parseFloat(item.amount).toFixed(2)}</td>
					<td>{item.method}</td>
					<td style={{ textAlign: 'right' }}><a href={'/order/' + item._id} className="btn btn-primary">Guarda</a></td>
				</tr>
			)
		})
		this.setState({ ordersInProgress: ordersDoing });
	}

	async editDate(e) {
		this.setState({ date: e.target.value });
		await this.loadAll(e.target.value)
	}

	render() {
		return (
			<main className="main-app">
				<div className="container mt-2">
					<label htmlFor="dateorders" className="d-block">Filtra per data:</label>
					<input type="date" name="dateorders" id="dateorders" defaultValue={this.state.date} onChange={this.editDate} />

					<hr />

					<p className="t-admin">Ordini da effettuare</p>
					<table className="tbl-d">
						<thead className="thd-d">
							<tr>
								<th>Tavolo</th>
								<th>Totale</th>
								<th>Pagamento</th>
								<th></th>
							</tr>
						</thead>
						<tbody>
							{this.state.orders}
						</tbody>
					</table>

					<p className="t-admin">Ordini in corso</p>
					<table className="tbl-d">
						<thead className="thd-d">
							<tr>
								<th>Tavolo</th>
								<th>Totale</th>
								<th>Pagamento</th>
								<th></th>
							</tr>
						</thead>
						<tbody>
							{this.state.ordersInProgress}
						</tbody>
					</table>

					<p className="t-admin">Ordini consegnati</p>
					<table className="tbl-d">
						<thead className="thd-d">
							<tr>
								<th>Tavolo</th>
								<th>Totale</th>
								<th>Pagamento</th>
								<th></th>
							</tr>
						</thead>
						<tbody>
							{this.state.ordersChecked}
						</tbody>
					</table>

				</div>
			</main>
		);
	}
}
