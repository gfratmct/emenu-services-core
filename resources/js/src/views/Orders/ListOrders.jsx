import React from "react";
import axios from 'axios';

// components
import Cover from '../../components/Cover';

export default class ListOrders extends React.Component {
  constructor() {
    super();

    this.state = {
      orders  : [],
      ordersChecked  : [],
      _csrf: $('meta[name="csrf"]').attr('content')
    };
  }

  /**
   * handleLogin
   * 
   * Calling when form in submitted 
   * and send data to server for 
   * login user
   * 
   * @param {Event} e 
   */
  componentWillMount() {
    axios.get("/api/orders", {
      headers: {
        'CSRF-Token': this.state._csrf
      }
    })
      .then(res => {
        let productList = res.data.map((item, index) => {
          return (
            <tr key={index}>
              <td>{item.tavolo}</td>
              <td>€ {parseFloat(item.tot).toFixed(2)}</td>
                <td>{item.method}</td>
              <td style={{ textAlign: 'right' }}><a href={'/order/'+item._id} className="btn btn-primary">Gurda</a></td>
            </tr>
          )
        })
        this.setState({ orders: productList });
      })
      .catch(err => console.log(err));

    axios.get("/api/orders/checked", {
        headers: {
          'CSRF-Token': this.state._csrf
        }
      })
        .then(res => {
          let productList = res.data.map((item, index) => {
            return (
              <tr key={index}>
                <td>{item.tavolo}</td>
                <td>€ {parseFloat(item.tot).toFixed(2)}</td>
                <td>{item.method}</td>
                <td style={{ textAlign: 'right' }}><a href={'/order/'+item._id} className="btn btn-primary">Guarda</a></td>
              </tr>
            )
          })
          this.setState({ ordersChecked: productList });
        })
        .catch(err => console.log(err));
  }

	render() {
		return (
      <main className="main-app">
        <div className="container">

          <p className="t-admin">Ordini da effettuare</p>
          <table className="tbl-d">
            <thead className="thd-d">
              <tr>
                <th>Tavolo</th>
                <th>Totale</th>
                <th>Pagamento</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {this.state.orders}
            </tbody>
          </table>
          
          <p className="t-admin">Ordini effettuati</p>
          <table className="tbl-d">
            <thead className="thd-d">
              <tr>
                <th>Tavolo</th>
                <th>Totale</th>
                <th>Pagamento</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {this.state.ordersChecked}
            </tbody>
          </table>
          
        </div>
      </main>
		);
	}
}
