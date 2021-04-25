import React, { useState } from "react";
import axios from "axios";

const LoginPanel = () => {
	const [error, setError] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const _csrf = $('meta[name="csrf"]').attr('content')

	/**
	 * handleLogin
	 * 
	 * Calling when form in submitted 
	 * and send data to server for 
	 * login user
	 * 
	 * @param {Event} e 
	 */
	const handleLogin = async (e) => {
		e.preventDefault();

		const { data } = await axios.post("/api/user/login", { email, password }, {
			headers: {
				'CSRF-Token': _csrf
			}
		});

		if (data.ok) {
			return window.location.href = '/';
		}

		return setError('Email o Password errati. Riprova.');
	}

	return (
		<div className="container mt-5">
			<div className="login-panel" style={{
				width: 300,
				disply: 'block',
				position: 'absolute',
				top: '50%',
				left: '50%',
				transform: 'translate(-50%, -50%)'
			}}>
				{
					error == '' ? '' :
						<div className="alert alert-danger">
							<strong>{error}</strong>
						</div>
				}
				<form onSubmit={handleLogin}>
					<input type="hidden" name="_csrf" value={_csrf} />
					<label htmlFor="username">Username</label>
					<input className="form-control" type="email" required id="email" name="email" onChange={(e) => setEmail(e.target.value)} />

					<label htmlFor="password">Password</label>
					<input className="form-control" type="password" required id="password" name="password" onChange={(e) => setPassword(e.target.value)} />
					<input type="submit" value="Send" className="btn btn-primary" style={{ width: 200, marginTop: 20 }} />
				</form>
			</div>
		</div>
	);
}

export default LoginPanel;