import React, { useEffect, useState } from "react";
import axios from 'axios';

const CheckOrdine = (props) => {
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
			<div className="container" style={{ marginTop: 50 }}>

				<div className="client__info">
					<p className="client__info__tavolo">Tavolo: {tavolo}</p>
					<p className="client__info__method">Metodo di Pagamento: {method}</p>
					<p className="client__info__total">Totale: &euro; {parseFloat(tot).toFixed(2)}</p>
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
			</div>
		</main>
	);
}

export default CheckOrdine;