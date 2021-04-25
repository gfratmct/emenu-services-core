import React, { useEffect, useState } from "react";
import { NavLink } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye } from '@fortawesome/free-solid-svg-icons';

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
					<td>
						<NavLink to={'/orders/' + item._id} className="btn btn-primary"><FontAwesomeIcon icon={faEye} /></NavLink>
					</td>
					<td>{item.tableinfo[0].name}</td>
					<td>€ {parseFloat(item.amount).toFixed(2)}</td>
					<td>{item.method}</td>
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
					<td>
						<NavLink to={'/orders/' + item._id} className="btn btn-primary"><FontAwesomeIcon icon={faEye} /></NavLink>
					</td>
					<td>{item.tableinfo[0].name}</td>
					<td>€ {parseFloat(item.amount).toFixed(2)}</td>
					<td>{item.method}</td>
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
					<td>
						<NavLink to={'/orders/' + item._id} className="btn btn-primary"><FontAwesomeIcon icon={faEye} /></NavLink>
					</td>
					<td>{item.tableinfo[0].name}</td>
					<td>€ {parseFloat(item.amount).toFixed(2)}</td>
					<td>{item.method}</td>
				</tr>
			)
		})

		setOrders(ordersList);
		setOrdersChecked(ordersChecked)
		setOrdersInProgress(ordersDoing);
	}

	return (
		<main className="main-app">
			<h2>Ordini</h2>
			<p>Qui vedrai gli ordini in arrivo dall'app, essi sono divisi in base allo stato che voi scegliete.</p>

			<hr/>

			<label htmlFor="dateorders" className="mt-0 d-block">Filtra per data:</label>
			<input type="date" name="dateorders" id="dateorders" defaultValue={date} onChange={(e) => setDate(e.target.value)} />

			<hr />

			<p className="t-admin mt-0">Ordini da effettuare</p>
			<table className="tbl-d mb-0">
				<thead className="thd-d">
					<tr>
						<th style={{ width: 170 }}></th>
						<th>Tavolo</th>
						<th>Totale</th>
						<th>Pagamento</th>
					</tr>
				</thead>
				<tbody>
					{orders}
				</tbody>
			</table>

			<hr/>

			<p className="t-admin mt-0">Ordini in corso</p>
			<table className="tbl-d mb-0">
				<thead className="thd-d">
					<tr>
						<th style={{ width: 170 }}></th>
						<th>Tavolo</th>
						<th>Totale</th>
						<th>Pagamento</th>
					</tr>
				</thead>
				<tbody>
					{ordersInProgress}
				</tbody>
			</table>

			<hr/>

			<p className="t-admin mt-0">Ordini consegnati</p>
			<table className="tbl-d">
				<thead className="thd-d">
					<tr>
						<th style={{ width: 170 }}></th>
						<th>Tavolo</th>
						<th>Totale</th>
						<th>Pagamento</th>
					</tr>
				</thead>
				<tbody>
					{ordersChecked}
				</tbody>
			</table>
		</main>
	);
}

export default ListOrders;