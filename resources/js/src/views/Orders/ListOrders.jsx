import React, { useEffect, useState } from "react";
import axios from 'axios';
import moment from 'moment';

// components

const ListOrders = () => {
	const [orders, setOrders] = useState([]);
	const [ordersChecked, setOrdersChecked] = useState([]);
	const [ordersInProgress, setOrdersInProgress] = useState([]);
	const [date, setDate] = useState(moment().format('yyyy-MM-DD'));
	const _csrf = $('meta[name="csrf"]').attr('content');

	useEffect(() => {
		const callData = async () => await loadAll(date);
		callData();
	}, [date]);

	const loadAll = async (date) => {
		const orders = await axios.get("/api/orders", {
			headers: {
				'CSRF-Token': _csrf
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

		const ordersCheckedApi = await axios.get("/api/orders/checked", {
			headers: {
				'CSRF-Token': _csrf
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

		const ordersDoingApi = await axios.get("/api/orders/doing", {
			headers: {
				'CSRF-Token': _csrf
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

		setOrders(ordersList);
		setOrdersChecked(ordersChecked)
		setOrdersInProgress(ordersDoing);
	}

	return (
		<main className="main-app">
			<div className="container mt-2">
				<label htmlFor="dateorders" className="d-block">Filtra per data:</label>
				<input type="date" name="dateorders" id="dateorders" defaultValue={date} onChange={(e) => setDate(e.target.value)} />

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
						{orders}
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
						{ordersInProgress}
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
						{ordersChecked}
					</tbody>
				</table>

			</div>
		</main>
	);
}

export default ListOrders;