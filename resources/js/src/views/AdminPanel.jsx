import React, { useState, useEffect } from "react";
import axios from 'axios';

const AdminPanel = () => {
	const [id, setId] = useState('');
	const [risto, setRisto] = useState(false);
	const [bar, setBar] = useState(false);
	const [order, setOrder] = useState(false);
	const [notetext, setNotetext] = useState('');
	const [notes, setNotes] = useState([]);
	const _csrf = $('meta[name="csrf"]').attr('content');

	useEffect(() => {
		const callData = async () => {
			const info = await axios.get('/api/informations/admin', {
				headers: {
					'CSRF-Token': _csrf
				}
			});

			setId(info.data.id);
			setRisto(info.data.statusRestaurant);
			setBar(info.data.statusBar);
			setOrder(info.data.statusOrder);

			const notes = await axios.get('/api/notes', {
				headers: {
					'CSRF-Token': _csrf
				}
			})

			let notesFixed = notes.data.map((item, index) => {
				return (
					<div key={index} className="col-md-3" style={{ marginTop: 10 }}>
						<div className="card-category">
							<p>{item.name}</p>
							<a href={'/api/notes/remove/' + item._id}>
								<i className="fas fa-times"></i>
							</a>
						</div>
					</div>
				);
			});

			setNotes(notesFixed);
		}

		callData();
	}, []);

	const handleSubmitOptions = async (e) => {
		e.preventDefault();

		await axios.post('/api/informations/edit',
			{
				id: id,
				risto: risto,
				bar: bar,
				order: order
			},
			{
				headers: {
					'CSRF-Token': _csrf
				}
			}
		)

		window.location.reload();
	}

	const handleSubmitNote = async () => {
		await axios.post('/api/notes/add', { notetext }, {
			headers: {
				'CSRF-Token': _csrf
			}
		});
	}

	return (
		<main className="main-app">
			<div className="container">

				<div className="evidence-options">
					<div className="row">
						<div className="col-md-4">
							<a href="/ordini" style={{ textDecoration: 'none' }}>
								<div className="card-evidence orders-card">
									<h1>Ordini</h1>
								</div>
							</a>
						</div>

						<div className="col-md-4">
							<a href="/products" style={{ textDecoration: 'none' }}>
								<div className="card-evidence products-card">
									<h1>Prodotti</h1>
								</div>
							</a>
						</div>

						<div className="col-md-4">
							<a href="/categorie" style={{ textDecoration: 'none' }}>
								<div className="card-evidence categories-card">
									<h1>Categorie</h1>
								</div>
							</a>
						</div>
					</div>
				</div>

				<hr />

				{/* Services Status */}
				<div className="services-status-controller">
					<h1>Stato dei servizi</h1>
					<form onSubmit={handleSubmitOptions}>
						<div className="row" style={{ alignItems: 'center' }}>
							<input type="hidden" name="id" value={id} />
							<div className="col-md-3 pt-1 pb-1 pr-1">
								<label htmlFor="risto">
									<input className="mr-2" type="checkbox" name="risto" id="risto" onChange={() => setRisto(!risto)} checked={risto} />
                    Ristorante ({risto ? 'Attivo' : 'Non attivo'})
                  </label>
							</div>
							<div className="col-md-3 p-1">
								<label htmlFor="bar">
									<input className="mr-2" type="checkbox" name="bar" id="bar" onChange={() => setBar(!bar)} checked={bar} />
                    Bar ({bar ? 'Attivo' : 'Non attivo'})
                  </label>
							</div>
							<div className="col-md-3 p-1">
								<label htmlFor="order">
									<input className="mr-2" type="checkbox" name="order" id="order" onChange={() => setOrder(!order)} checked={order} />
                    Ordini ({order ? 'Attivo' : 'Non attivo'})
                  </label>
							</div>
							<div className="col-md-3">
								<input type="submit" value="Modifica Valori" className="btn btn-block btn-success" />
							</div>
						</div>
					</form>
				</div>

				<hr />

				{/* Notes */}
				<div className="notes-section">
					<h1>Note</h1>
					{/* Form new note */}
					<form onSubmit={handleSubmitNote}>

						<div className="row">
							<div className="col-md-9">
								<label htmlFor="notetext">Nota</label>
								<input type="text" maxLength="225" className="form-control" name="notetext" id="notetext" onChange={(e) => setNotetext(e.target.value)} />
							</div>
							<div className="col-md-3">
								<label htmlFor="">&nbsp;</label>
								<input type="submit" value="Aggiungi" className="btn btn-primary btn-block" />
							</div>
						</div>

					</form>

					<hr />

					<div className="row">
						{notes}
					</div>
				</div>
			</div>
		</main>
	);
}

export default AdminPanel;