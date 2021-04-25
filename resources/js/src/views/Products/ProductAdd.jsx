import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductAdd = () => {
	const [name, setName] = useState('');
	const [description, setDescription] = useState('');
	const [price, setPrice] = useState('');
	const [categoryId, setCategoryId] = useState('');
	const [cons, setCons] = useState(false);
	const [a_name, setA_name] = useState('');
	const [a_price, setA_price] = useState('');
	const [a_max, setA_max] = useState('');
	const [others, setOthers] = useState([]);
	const [categories, setCategories] = useState([]);
	const _csrf = $('meta[name="csrf"]').attr('content');

	useEffect(() => {
		const callData = async () => {
			const { data } = await axios.get('/api/categories');

			let resCategories = data.map((item, index) => {
				return (
					<option key={index} value={item._id}>{item.name}</option>
				);
			});

			setCategories(resCategories);
		}

		callData();
	}, []);

	/**
	 * handleLogin
	 * 
	 * Calling when form in submitted 
	 * and send data to server for 
	 * login user
	 * 
	 * @param {Event} e 
	 */
	const handleCreate = async (e) => {
		e.preventDefault();

		const { data } = await axios.post("/api/products/add", {
			name: name,
			description: description,
			price: price,
			categoryId: categoryId,
			cons: cons,
			others: others
		}, {
			headers: {
				'CSRF-Token': _csrf
			}
		});

		if (data.ok) {
			return window.location.href = '/products';
		}
	}

	const handleAddAggiunta = async () => {
		let data = others;

		data.push({
			name: a_name,
			price: isNaN(parseFloat(a_price)) ? 0 : a_price,
			max: isNaN(parseInt(a_max)) ? 0 : a_max,
		});

		setA_max('');
		setA_price('');
		setA_name('');
		setOthers(data);
	}

	const handleRemoveAggiunta = async (e) => {
		let data = others;

		data.splice(e.target.dataset.index, 1);

		setOthers(data);
	}

	return (
		<div className="main-app">
			<h2>Aggiungi un prodotto</h2>

			<hr/>

			<form onSubmit={handleCreate}>
				<div className="row">
					<div className="col-md-6">
						<label htmlFor="name-product">Nome Prodotto</label>
						<input className="form-control" type="text" name="name" id="name-product" onChange={(e) => setName(e.target.value)} />

						<label htmlFor="price-product">Prezzo Prodotto</label>
						<input className="form-control" step="0.01" type="number" name="price" id="price-product" onChange={(e) => setPrice(e.target.value)} />
					</div>
					<div className="col-md-6">
						<label htmlFor="info-product">Info Prodotto</label>
						<input className="form-control" type="text" name="description" id="info-product" onChange={(e) => setDescription(e.target.value)} />

						<label htmlFor="cat-product">Categoria Prodotto</label>
						<select className="form-control" name="categoryId" id="cat-product" onChange={(e) => setCategoryId(e.target.value)}>
							<option value="">Seleziona una catagoria</option>
							{categories}
						</select>

						<label htmlFor="cons-product"><input type="checkbox" name="cons" id="cons-product" onChange={() => setCons(!cons)} /> Consigliati</label>

						<input type="submit" value="Aggiungi" className="btn btn-success btn-block" />
					</div>
				</div>

			</form>
			{/* aggiunte */}
			<div className="aggiunte-product mt-5" id="aggiunte-product">
				<h2>Aggiungi delle aggiunte extra nel tuo prodotto</h2>
				<div className="row">
					<div className="col-md-3">
						<input type="text" className="form-control" name="a_name" value={a_name} placeholder="Nome aggiunta" onChange={(e) => setA_name(e.target.value)} />
					</div>
					<div className="col-md-3">
						<input type="number" step="0.01" className="form-control" name="a_price" value={a_price} placeholder="Prezzo aggiuntivo" onChange={(e) => setA_price(e.target.value)} />
					</div>
					<div className="col-md-3">
						<input type="number" step="1" className="form-control" name="a_max" value={a_max} placeholder="Massimo" onChange={(e) => setA_max(e.target.value)} />
					</div>
					<div className="col-md-3">
						<button type="button" className="h-100 btn btn-secondary btn-block" onClick={handleAddAggiunta}>Aggiungi</button>
					</div>
				</div>
				<table className="tbl mt-3">
					<thead className="tbl-d">
						<tr>
							<th></th>
							<th>Nome</th>
							<th>Prezzo</th>
							<th>Max</th>
						</tr>
					</thead>
					<tbody>
						{
							others.map((item, index) => {
								return (
									<tr key={index}>
										<td><button className="btn btn-danger" onClick={handleRemoveAggiunta} data-index={index}><i className="fas fa-trash"></i></button></td>
										<td>{item.name}</td>
										<td style={{ textAlign: 'left' }}>€ {parseFloat(item.price).toFixed(2)}</td>
										<td style={{ textAlign: 'left' }}>{parseInt(item.max)}</td>
									</tr>
								);
							})
						}
					</tbody>

				</table>
			</div>
		</div>
	);
}

export default ProductAdd;