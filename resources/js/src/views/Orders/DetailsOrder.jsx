import React, { useEffect, useState } from "react";
import axios from 'axios';

const DetailsOrder = (props) => {
	const id = props.match.params.id;
	const [products, setProducts] = useState('')
	const [tavolo, setTavolo] = useState('')
	const [tot, setTot] = useState('')
	const [method, setMethod] = useState('')
	const [status, setStatus] = useState(0);

	useEffect(() => {
		const callData = async () => {
			const { data } = await axios.get('/api/orders/by/' + id)

			setTavolo(data.tableinfo[0].name);
			setTot(data.amount);
			setMethod(data.method);
			setStatus(data.status);

			let cartUser = data.products.map((item, index) => {
				return (
					<tr key={index}>
						<td>{item.name}</td>
						<td>{item.info}</td>
						<td>€ {parseFloat(item.price).toFixed(2)}</td>
						<td><ul>{item.others.length > 0 ? item.others.map((aggiunta, index) => {
							return (
								<li key={index}>{aggiunta.name}</li>
							)
						}) : null}</ul></td>
					</tr>
				);
			})

			setProducts(cartUser);
		}

		callData();
	}, []);

	const handleCheck = async () => {
		const { data } = await axios.get('/api/orders/check/' + id);

		if (data.ok) {
			alert('Ordine impostato come "Consegnato"!');
			window.location.href = '/ordini';
			return;
		}

		alert('Ordine non consegnato!');
	}

	const handleToDo = async () => {
		const { data } = await axios.get('/api/orders/todo/' + id);

		if (data.ok) {
			alert('Ordine impostato come "Da Effettuare"!');
			window.location.href = '/ordini';
			return;
		}

		alert('Ordine non consegnato!');
	}

	const handleDoing = async () => {
		const { data } = await axios.get('/api/orders/doing/' + id)

		if (data.ok) {
			alert('Ordine impostato come "In Corso"!');
			window.location.href = '/ordini';
			return;
		}

		alert('Ordine non consegnato!');
	}

	const handleDelete = async () => {
		const { data } = await axios.get('/api/orders/delete/' + id)

		if (data.ok) {
			alert('Ordine eliminato!');
			window.location.href = '/';
			return;
		}

		alert('Ordine non eliminato!');
	}

	return (
		<main className="main-app">
			<h2>Dettagli Ordine ID: {id}</h2>
			<p>Qui potrai vedere l'ordine in modo dettagliato e modificare lo stato. NB. Ogni volta che si cambia stato il cliente verrà avvertito via email del cambio.</p>

			<hr/>

			<div className="w-50">
				<table className="tbl-order">
					<tr>
						<th>Tavolo</th>
						<td>{ tavolo }</td>
					</tr>
					<tr>
						<th>Metodo di Pagamento</th>
						<td>{ method }</td>
					</tr>
					<tr>
						<th>Totale</th>
						<td>&euro; { parseFloat(tot).toFixed(2) }</td>
					</tr>
				</table>
			</div>

			<hr />

			<p className="products__table__title">Prodotti</p>
			<table className="tbl-d">
				<thead className="thd-d">
					<tr>
						<th>Nome</th>
						<th>Info</th>
						<th>Prezzo</th>
						<th>Aggiunte</th>
					</tr>
				</thead>
				<tbody>
					{products}
				</tbody>
			</table>

			<hr />

			<h2>Azioni</h2>

			{
				status === 0 ?
					<input type="button" className="d-block mt-2 btn btn-primary" value="Imposta come 'In Corso'" onClick={handleDoing} />
					: null
			}
			{
				status === 1 ?
					<>
						<input type="button" className="d-block mt-2 btn btn-primary" value="Imposta come 'Consegnato'" onClick={handleCheck} />
						<input type="button" className="d-block mt-2 btn btn-primary" value="Imposta come 'Da Effettuare'" onClick={handleToDo} />
					</>
					: null
			}

			{
				status === 2 ?
					<>
						<input type="button" className="d-block mt-2 btn btn-primary" value="Imposta come 'In Corso'" onClick={handleDoing} />
						<input type="button" className="d-block mt-2 btn btn-primary" value="Imposta come 'Da Effettuare'" onClick={handleToDo} />
					</>
					: null
			}
			<input type="button" className="d-block mt-2 btn btn-danger" value="Elimina" onClick={handleDelete} />
		</main>
	);
}

export default DetailsOrder;