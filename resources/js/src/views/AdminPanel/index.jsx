import React, { useState, useEffect } from "react";
import { NavLink } from 'react-router-dom';
import axios from 'axios';

const AdminPanel = () => {
	const [notetext, setNotetext] = useState('');
	const [notes, setNotes] = useState([]);
	const _csrf = $('meta[name="csrf"]').attr('content');

	useEffect(() => {
		const callData = async () => {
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
							<NavLink to={'/api/notes/remove/' + item._id}>
								<i className="fas fa-times"></i>
							</NavLink>
						</div>
					</div>
				);
			});

			setNotes(notesFixed);
		}

		callData();
	}, []);

	const handleSubmitNote = async () => {
		await axios.post('/api/notes/add', { notetext }, {
			headers: {
				'CSRF-Token': _csrf
			}
		});
	}

	return (
		<main className="main-app">
			<div className="evidence-options">
				<div className="row">
					<div className="col-md-4">
						<NavLink to="/orders" style={{ textDecoration: 'none' }}>
							<div className="card-evidence orders-card">
								<h1>Ordini</h1>
							</div>
						</NavLink>
					</div>

					<div className="col-md-4">
						<NavLink to="/products" style={{ textDecoration: 'none' }}>
							<div className="card-evidence products-card">
								<h1>Prodotti</h1>
							</div>
						</NavLink>
					</div>

					<div className="col-md-4">
						<NavLink to="/categories" style={{ textDecoration: 'none' }}>
							<div className="card-evidence categories-card">
								<h1>Categorie</h1>
							</div>
						</NavLink>
					</div>
				</div>
			</div>

			<hr />

			{/* Notes */}
			<div className="notes-section">
				<h1>Note</h1>
				{/* Form new note */}
				<form onSubmit={handleSubmitNote}>

					<div className="row">
						<div className="col-md-9">
							<label htmlFor="" className="d-block">&nbsp;</label>
							<input type="text" maxLength="225" placeholder="Scrivi qui la tua nota..." className="form-control" name="notetext" id="notetext" onChange={(e) => setNotetext(e.target.value)} />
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
		</main>
	);
}

export default AdminPanel;