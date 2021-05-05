import React, { useState } from "react";
import axios from "axios";

const UserAdd = () => {
	const [name, setName] = useState('');
	const [surname, setSurname] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const _csrf = $('meta[name="csrf"]').attr('content');

	const handleCreate = async (e) => {
		e.preventDefault();

		const { data } = await axios.post("/api/admin/user/add", {
			name: name,
			surname: surname,
			email: email,
			password: password,
		}, {
			headers: {
				'CSRF-Token': _csrf
			}
		});

		if (data.ok) {
			return window.location.href = '/admin/users';
		}
	}

	return (
		<div className="main-app">
			<h2>Aggiungi un nuovo utente</h2>

			<hr/>

			<form onSubmit={handleCreate}>
				<div className="row">
					<div className="col-md-6">
						<label htmlFor="name">Nome</label>
						<input className="form-control" type="text" name="name" id="name" onChange={(e) => setName(e.target.value)} />
					</div>

					<div className="col-md-6">
						<label htmlFor="surname">Cognome</label>
						<input className="form-control" type="text" name="surname" id="surname" onChange={(e) => setSurname(e.target.value)} />
					</div>

					<div className="col-md-6">
						<label htmlFor="email">Email</label>
						<input className="form-control" type="email" name="email" id="email" onChange={(e) => setEmail(e.target.value)} />
					</div>

					<div className="col-md-6">
						<label htmlFor="password">Password</label>
						<input className="form-control" type="password" name="password" id="password" onChange={(e) => setPassword(e.target.value)} />
					</div>
				</div>

				<hr/>

				<input type="submit" value="Aggiungi" className="btn btn-success btn-block" />
			</form>
		</div>
	);
}

export default UserAdd;