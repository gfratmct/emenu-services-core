import React, { useEffect, useState } from "react";
import { NavLink } from 'react-router-dom';
import axios from 'axios';

const CategoriesPanel = () => {
	const [category, setCategory] = useState('');
	const [categories, setCategories] = useState([]);
	const _csrf = $('meta[name="csrf"]').attr('content');

	useEffect(() => {
		const callData = async () => {
			const { data } = await axios.get('/api/categories', {
				headers: {
					'CSRF-Token': _csrf
				}
			})

			let _categories = data.map((item, index) => {
				return (
					<div key={index} className="col-md-3" style={{ marginTop: 10 }}>
						<div className="card-category">
							<p>{item.name}</p>
							<NavLink to={'/api/categories/remove/' + item._id}>
								<i className="fas fa-times"></i>
							</NavLink>
						</div>
					</div>
				);
			});

			setCategories(_categories);
		}

		callData();
	}, [])

	const handleSubmitCategory = async (e) => {
		await axios.post('/api/categories/add', { category }, {
			headers: {
				'CSRF-Token': _csrf
			}
		});
	}

	return (
		<main className="main-app">
			{/* Categories */}
			<div className="category-section">
				<h2>Categorie</h2>
				<p>Qui puoi inserire le varie categorie dei prodotti che offri.</p>

				<hr/>
				
				{/* Form new note */}
				<form onSubmit={handleSubmitCategory}>
					<div className="row">
						<div className="col-md-9">
							<label htmlFor="category">Nome categoria</label>
							<input type="text" maxLength="225" className="form-control" name="category" id="category" onChange={e => setCategory(e.target.value)} />
						</div>
						<div className="col-md-3">
							<label htmlFor="">&nbsp;</label>
							<input type="submit" value="Aggiungi" className="btn btn-primary btn-block" />
						</div>
					</div>

				</form>

				<hr />

				<div className="row">
					{categories}
				</div>
			</div>
		</main>
	);
}

export default CategoriesPanel;