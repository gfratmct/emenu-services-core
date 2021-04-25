import React, { useState } from 'react';
import axios from 'axios';

const AddTable = () => {
	const [name, setName] = useState('');
	const [access_code, setAccess_code] = useState('');
	const _csrf = $('meta[name="csrf"]').attr('content');

	const handleCreate = async (e) => {
		e.preventDefault();

		const { data } = await axios.post('/api/tables/add', {
			name: name,
			access_code: access_code
		},
			{
				headers: {
					'CSRF-Token': _csrf
				}
			});

		if (data.ok) {
			return window.location.href = '/tables';
		}

		return this.setState({ error: data.msg });
	}

	return (
		<div className="main-app">
			<h2>Aggiungi nuovo tavolo</h2>

			<hr/>

			<form onSubmit={handleCreate}>
				<div className="row">
					<div className="col-md-6">
						<label htmlFor="name">Nome/Numero tavolo</label>
						<input type="text" className="form-control" name="name" id="name" required onChange={(e) => setName(e.target.value)} />

						<input type="submit" value="Conferma" className="btn btn-success mt-2" />
					</div>
					<div className="col-md-6">
						<label htmlFor="access_code">Codice Sicurezza</label>
						<input type="text" className="form-control" name="access_code" id="access_code" required onChange={(e) => setAccess_code(e.target.value)} />
					</div>
				</div>
			</form>
		</div>
	)
}

export default AddTable;