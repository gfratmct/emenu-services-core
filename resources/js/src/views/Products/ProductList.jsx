import React, { useState, useEffect } from "react";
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
						<td>{item.name}</td>
						<td>&euro; {parseFloat(item.price).toFixed(2)}</td>
						<td>{item.categoryinfo[0].name}</td>
						<td>{item.cons == '1' ? 'SI' : 'NO'}</td>
						<td style={{ textAlign: 'right' }}><a href={'/products/edit/' + item._id} className="btn btn-primary">Modifica</a><a style={{ marginLeft: 10 }} href={'/api/products/remove/' + item._id} className="btn btn-danger">Elimina</a></td>
					</tr>
				)
			})

			setData(productList);
		}

		callData();
	}, []);

	return (
		<div className="container mt-5">
			<a href="/products/add" className="btn btn-success mb-3">Aggiungi prodotto</a>
			<table className="tbl-d">
				<thead className="thd-d">
					<tr>
						<th>Nome</th>
						<th>Prezzo</th>
						<th>Categoria</th>
						<th>Consigliato</th>
						<th></th>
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