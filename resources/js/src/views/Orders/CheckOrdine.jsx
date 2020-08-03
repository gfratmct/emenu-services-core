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
    }

    this.handleCheck = this.handleCheck.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
  }

  componentWillMount() {
    axios.get('/api/orders/by/'+this.props.match.params.id)
    .then(res => {
      console.log(res.data[0])
      this.setState({ tavolo: res.data[0].tavolo });
      this.setState({ tot: res.data[0].tot });
      this.setState({ method: res.data[0].method });

      let jsonCart = JSON.parse(res.data[0].products);

      let cardUser = jsonCart.map((item, index) => {
        return (
          <tr key={index}>
            <td>{item.name}</td>
            <td>{item.info}</td>
            <td>€ {parseFloat(item.price).toFixed(2)}</td>
            <td><ul>{ item.aggiunte.length > 0 ? item.aggiunte.map((aggiunta, index) => {
              return (
                <li key={ index }>{aggiunta.name}</li>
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
    axios.get('/api/orders/check/'+this.props.match.params.id)
      .then(res => {
        if ( res.data.ok ){
          alert('Ordine consegnato!');
          window.location.href='/';
          return;
        }
        alert('Ordine non consegnato!');
      })
      .catch(err => console.log(err));
  }

  handleDelete() {
    axios.get('/api/orders/delete/'+this.props.match.params.id)
      .then(res => {
        if ( res.data.ok ){
          alert('Ordine eliminato!');
          window.location.href='/';
          return;
        }
        alert('Ordine non eliminato!');
      })
      .catch(err => console.log(err));
  }

	render() {
		return (
      <main className="main-app">
        <div className="container" style={{ marginTop: 50}}>
          
          <div className="client__info">
            <p className="client__info__tavolo">Tavolo: { this.state.tavolo }</p>
            <p className="client__info__method">Metodo di Pagamento{ this.state.method }</p>
            <p className="client__info__total">Totale: { this.state.tot }</p>
          </div>

          <hr/>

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

          <hr/>

          <input type="button" className="btn btn-success" value="Conferma" onClick={ this.handleCheck } />
          <input type="button" className="btn btn-danger" value="Elimina" onClick={ this.handleDelete } />
          <a style={{ marginLeft: 10 }} href={'/order/pdf/'+this.props.match.params.id} className="btn btn-success">Stampa PDF</a>

        </div>
      </main>
		);
	}
}
