import React from "react";
import axios from 'axios';

export default class CheckOrdine extends React.Component {
	constructor(props) {
		super(props);

		this.state = {
			products: '',
			tavolo: '',
			tot: '',
			method: '',
			stauts: 0
		}

		this.handleCheck = this.handleCheck.bind(this);
		this.handleDoing = this.handleDoing.bind(this);
		this.handleToDo = this.handleToDo.bind(this);
		this.handleDelete = this.handleDelete.bind(this);
	}

	componentWillMount() {
		axios.get('/api/orders/by/' + this.props.match.params.id)
			.then((res) => {
				this.setState({ tavolo: res.data.nDesk });
				this.setState({ tot: res.data.amount });
				this.setState({ method: res.data.method });
				this.setState({ status: res.data.status });

				let cardUser = res.data.products.map((item, index) => {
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

				this.setState({ products: cardUser });
			})
			.catch(err => console.log(err));
	}

	handleCheck() {
		axios.get('/api/orders/check/' + this.props.match.params.id)
			.then(res => {
				if (res.data.ok) {
					alert('Ordine impostato come "Consegnato"!');
					window.location.href = '/';
					return;
				}
				alert('Ordine non consegnato!');
			})
			.catch(err => console.log(err));
	}

	handleToDo() {
		axios.get('/api/orders/todo/' + this.props.match.params.id)
			.then(res => {
				if (res.data.ok) {
					alert('Ordine impostato come "Da Effettuare"!');
					window.location.href = '/';
					return;
				}
				alert('Ordine non consegnato!');
			})
			.catch(err => console.log(err));
	}

	handleDoing() {
		axios.get('/api/orders/doing/' + this.props.match.params.id)
			.then(res => {
				if (res.data.ok) {
					alert('Ordine impostato come "In Corso"!');
					window.location.href = '/';
					return;
				}
				alert('Ordine non consegnato!');
			})
			.catch(err => console.log(err));
	}

	handleDelete() {
		axios.get('/api/orders/delete/' + this.props.match.params.id)
			.then(res => {
				if (res.data.ok) {
					alert('Ordine eliminato!');
					window.location.href = '/';
					return;
				}
				alert('Ordine non eliminato!');
			})
			.catch(err => console.log(err));
	}

	render() {
		return (
			<main className="main-app">
				<div className="container" style={{ marginTop: 50 }}>

					<div className="client__info">
						<p className="client__info__tavolo">Tavolo: {this.state.tavolo}</p>
						<p className="client__info__method">Metodo di Pagamento: {this.state.method}</p>
						<p className="client__info__total">Totale: &euro; {parseFloat(this.state.tot).toFixed(2)}</p>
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
							{this.state.products}
						</tbody>
					</table>

					<hr />

					{
						this.state.status === 0 ?
							<input type="button" className="d-block mt-2 btn btn-primary" value="Imposta come 'In Corso'" onClick={this.handleDoing} />
							: null
					}
					{
						this.state.status === 1 ?
							<>
								<input type="button" className="d-block mt-2 btn btn-primary" value="Imposta come 'Consegnato'" onClick={this.handleCheck} />
								<input type="button" className="d-block mt-2 btn btn-primary" value="Imposta come 'Da Effettuare'" onClick={this.handleToDo} />
							</>
							: null
					}

					{
						this.state.status === 2 ?
							<>
								<input type="button" className="d-block mt-2 btn btn-primary" value="Imposta come 'In Corso'" onClick={this.handleDoing} />
								<input type="button" className="d-block mt-2 btn btn-primary" value="Imposta come 'Da Effettuare'" onClick={this.handleToDo} />
							</>
							: null
					}
					<a href={'/order/pdf/' + this.props.match.params.id} className="mt-2 btn btn-success">Stampa PDF</a>
					<input type="button" className="d-block mt-2 btn btn-danger" value="Elimina" onClick={this.handleDelete} />

				</div>
			</main>
		);
	}
}
