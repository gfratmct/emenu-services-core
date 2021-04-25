import React, { useEffect, useState } from "react";
import axios from 'axios';

const ServicesPanel = () => {
	const [id, setId] = useState('');
	const [risto, setRisto] = useState(false);
	const [bar, setBar] = useState(false);
	const [order, setOrder] = useState(false);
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
		}

		callData();
	}, [])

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


	return (
		<main className="main-app">
			<div className="services-status">
				<h2>Stato dei servizi</h2>
				<p>Qui potrai controllare la tua app attivando o disattivando le varie sezione.</p>

				<hr />

				<form onSubmit={handleSubmitOptions}>
					<ul style={{ listStyle: 'none', paddingLeft: '0' }}>
						<li>
							<label htmlFor="restaurant">
								<input className="mr-2" type="checkbox" name="restaurant" id="restaurant" onChange={() => setRisto(!risto)} checked={risto} />
                Ristorante ({risto ? 'Attivo' : 'Non attivo'})
							</label>
						</li>
						<li>
							<label htmlFor="bar">
								<input className="mr-2" type="checkbox" name="bar" id="bar" onChange={() => setBar(!bar)} checked={bar} />
                Bar ({bar ? 'Attivo' : 'Non attivo'})
              </label>
						</li>
						<li>
							<label htmlFor="orders">
								<input className="mr-2" type="checkbox" name="orders" id="orders" onChange={() => setOrder(!order)} checked={order} />
                Ordini ({order ? 'Attivo' : 'Non attivo'})
              </label>
						</li>
					</ul>
					<input type="submit" value="Modifica Valori" className="btn btn-primary" />
				</form>
			</div>
		</main>
	);
}

export default ServicesPanel;