import React, { useState, useEffect } from "react";
import axios from "axios";

const ProductEdit = (props) => {
	const _id = props.match.params.id;
	const [name, setName] = useState('');
	const [description, setDescription] = useState('');
	const [price, setPrice] = useState('');
	const [categoryId, setCategoryId] = useState(null);
	const [cons, setCons] = useState(false);
	const [a_name, setA_name] = useState('');
	const [a_price, setA_price] = useState('');
	const [a_max, setA_max] = useState('');
	const [others, setOthers] = useState([]);
	const [categories, setCategories] = useState(null);
	const _csrf = $('meta[name="csrf"]').attr('content');

	useEffect(() => {
		const callData = async () => {
			let { data } = await axios.get("/api/products/get/" + _id, {}, {
				headers: {
					'CSRF-Token': _csrf
				}
			});

			setName(data.name);
			setDescription(data.description);
			setPrice(data.price);
			setCategoryId(data.categoryId);
			setCons(data.cons);
			setOthers(data.others == undefined ? [] : data.others);

			const categories = await axios.get('/api/categories');
			const dateCategories = categories.data;

			let categoriesMap = dateCategories.map((item, index) => {
				return (
					<option key={index} value={item._id}>{item.name}</option>
				);
			});

			setCategories(categoriesMap);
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
		const { data } = await axios.post("/api/products/edit/" + _id, {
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

		setA_name('');
		setA_price('');
		setA_max('');
		setOthers(data);
	}

	const handleRemoveAggiunta = async (e) => {
		let data = others;
		data.splice(e.target.dataset.index, 1);
		setOthers(data);
	}

	return (
		<div className="main-app">
			<h2>Modifica {name}</h2>

			<hr/>
			
			<form onSubmit={handleCreate}>
				<div className="row">
					<div className="col-md-6">
						<label htmlFor="name-product">Nome Prodotto</label>
						<input value={name} className="form-control" type="text" name="name" id="name-product" onChange={e => setName(e.target.value)} />

						<label htmlFor="price-product">Prezzo Prodotto</label>
						<input value={price} className="form-control" step="0.01" type="number" name="price" id="price-product" onChange={e => setPrice(e.target.value)} />
					</div>
					<div className="col-md-6">
						<label htmlFor="info-product">Info Prodotto</label>
						<input value={description} className="form-control" type="text" name="description" id="info-product" onChange={e => setDescription(e.target.value)} />

						<label htmlFor="cat-product">Categoria Prodotto</label>
						{
							categoryId != null && categories != null ?
								<select defaultValue={categoryId} className="form-control" name="categoryId" id="cat-product" onChange={e => setCategoryId(e.target.value)}>
									<option value="">Seleziona una catagoria</option>
									{categories}
								</select>
								: null}

						<label htmlFor="cons-product"><input checked={cons} type="checkbox" name="cons" id="cons-product" onChange={() => setCons(!cons)} /> Consigliati</label>


						<input type="submit" value="Modifica" className="btn btn-primary btn-block" />
					</div>
				</div>
			</form>
			{/* Aggiunte */}
			<div className="aggiunte-product mt-5" id="aggiunte-product">
				<h2>Aggiungi delle aggiunte extra nel tuo prodotto</h2>
				<div className="row">
					<div className="col-md-3">
						<input type="text" className="form-control" name="a_name" value={a_name} placeholder="Nome aggiunta" onChange={e => setA_name(e.target.value)} />
					</div>
					<div className="col-md-3">
						<input type="number" step="0.01" className="form-control" name="a_price" value={a_price} placeholder="Prezzo aggiuntivo" onChange={e => setA_price(e.target.value)} />
					</div>
					<div className="col-md-3">
						<input type="number" step="1" className="form-control" name="a_max" value={a_max} placeholder="Massimo" onChange={e => setA_max(e.target.value)} />
					</div>
					<div className="col-md-3">
						<button type="button" className="h-100 btn btn-secondary btn-block" onClick={handleAddAggiunta}>Aggiungi</button>
					</div>
				</div>
				<table className="tbl-d mt-3">
					<thead className="thd-d">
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


export default ProductEdit;