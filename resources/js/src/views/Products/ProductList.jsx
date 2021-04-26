import React, { useState, useEffect } from "react";
import { NavLink } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

import axios from "axios";

const ProductList = () => {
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
			const { data } = await axios.get("/api/products", {
				headers: {
					'CSRF-Token': _csrf
				}
			});

			let productList = data.map((item) => {
				return (
					<tr key={item._id}>
						<td>
							<NavLink to={'/products/edit/' + item._id} className="btn btn-primary"><FontAwesomeIcon icon={faEdit} /></NavLink>
							<NavLink style={{ marginLeft: 10 }} to={'/api/products/remove/' + item._id} className="btn btn-danger"><FontAwesomeIcon icon={faTrash} /></NavLink>
							</td>
						<td>{item.name}</td>
						<td>&euro; {parseFloat(item.price).toFixed(2)}</td>
						<td>{item.categoryinfo[0].name}</td>
						<td>{item.cons == '1' ? 'SI' : 'NO'}</td>
					</tr>
				)
			})

			setData(productList);
		}

		callData();
	}, []);

	return (
		<div className="main-app">
			<h2>Prodotti</h2>
			<p>Qui potrai inserire i prodotti del tuo locale.</p>

			<hr/>
			
			<NavLink to="/products/add" className="btn btn-success mb-3">Aggiungi prodotto</NavLink>
			<table className="tbl-d">
				<thead className="thd-d">
					<tr>
						<th style={{ width: 170 }}></th>
						<th>Nome</th>
						<th>Prezzo</th>
						<th>Categoria</th>
						<th>Consigliato</th>
					</tr>
				</thead>
				<tbody>
					{data}
				</tbody>
			</table>
		</div>
	);
}

export default ProductList;