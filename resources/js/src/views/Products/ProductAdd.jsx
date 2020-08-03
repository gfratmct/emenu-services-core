import React from "react";
import axios from "axios";

export default class ProductAdd extends React.Component {
  constructor() {
    super();

    this.state = {
      error: '',
      name: '',
      info: '',
      price: '',
      cat: '',
      cons: '',
      a_name: '',
      a_price: '',
      a_max: '',
      aggiunte: [],
      categories: [],
      _csrf: $('meta[name="csrf"]').attr('content')
    };

    // for access 'this'
    this.handleOnChange = this.handleOnChange.bind(this);
    this.handleRemoveAggiunta = this.handleRemoveAggiunta.bind(this);
    this.handleCreate = this.handleCreate.bind(this);
    this.handleAddAggiunta = this.handleAddAggiunta.bind(this);
  }

  componentWillMount() {
    axios.get('/api/categories')
      .then(res => {
        let categories = res.data.map((item, index) => {
          return (
            <option key={index} value={item.name}>{item.name}</option>
          );
        });
        this.setState({ categories: categories });
      })
      .catch(err => console.log(err));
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
  handleCreate(e) {
    e.preventDefault();
    axios.post("/api/products/add", this.state, {
      headers: {
        'CSRF-Token': this.state._csrf
      }
    })
      .then(res => {
        if ( res.data.ok ) {
          return window.location.href = '/products';
        }

        return this.setState({ error: res.data.msg });
      })
      .catch(err => console.log(err));
  }

  /**
   * handleOnChange
   * 
   * Save to this.state data
   * from login form
   * 
   * @param {Event} e 
   */
  handleOnChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleAddAggiunta() {
    let data = this.state.aggiunte;
    data.push({
      name: this.state.a_name,
      price: isNaN(parseFloat(this.state.a_price)) ? 0 : this.state.a_price,
      max: isNaN(parseInt(this.state.a_max)) ? 0 : this.state.a_max,
    });
    this.setState({
      a_name: '',
      a_price: '',
      a_max: '',
      aggiunte: data
    });
  }

  handleRemoveAggiunta(e) {
    let data = this.state.aggiunte;

    data.splice(e.target.dataset.index ,1);

    this.setState({
      aggiunte: data
    });
  }

  render() {
    return (
      <div className="container mt-5">
        <form onSubmit={ this.handleCreate }>
          <div className="row">
            <div className="col-md-6">
              <label htmlFor="name-product">Nome Prodotto</label>
              <input className="form-control" type="text" name="name" id="name-product" onChange={ this.handleOnChange }/>

              <label htmlFor="price-product">Prezzo Prodotto</label>
              <input className="form-control" step="0.01" type="number" name="price" id="price-product" onChange={ this.handleOnChange }/>
            </div>
            <div className="col-md-6">
              <label htmlFor="info-product">Info Prodotto</label>
              <input className="form-control" type="text" name="info" id="info-product" onChange={ this.handleOnChange }/>

              <label htmlFor="cat-product">Categoria Prodotto</label>
              <select className="form-control" name="cat" id="cat-product" onChange={ this.handleOnChange }>
                <option value="">Seleziona una catagoria</option>
                {this.state.categories}
              </select>

              <label htmlFor="cons-product"><input type="checkbox" name="cons" id="cons-product" onChange={ this.handleOnChange } /> Consigliati</label>

              <input type="submit" value="Aggiungi" className="btn btn-success btn-block" />
            </div>
          </div>

        </form>
        {/* Aggiunte */}
        <div className="aggiunte-product mt-5" id="aggiunte-product">
          <h2>Aggiungi delle aggiunte extra nel tuo prodotto</h2>
          <div className="row">
            <div className="col-md-3">
              <input type="text" className="form-control" name="a_name" value={this.state.a_name} placeholder="Nome aggiunta" onChange={ this.handleOnChange } />
            </div>
            <div className="col-md-3">
              <input type="number" step="0.01" className="form-control" name="a_price" value={this.state.a_price} placeholder="Prezzo aggiuntivo" onChange={ this.handleOnChange } />
            </div>
            <div className="col-md-3">
              <input type="number" step="1" className="form-control" name="a_max" value={this.state.a_max} placeholder="Massimo" onChange={ this.handleOnChange } />
            </div>
            <div className="col-md-3">
              <button type="button" className="h-100 btn btn-secondary btn-block" onClick={ this.handleAddAggiunta }>Aggiungi</button>
            </div>
          </div>
          <table className="table mt-3">
            <thead className="thead-dark">
              <tr>
                <th></th>
                <th>Nome</th>
                <th>Prezzo</th>
                <th>Max</th>
              </tr>
            </thead>
            <tbody>
              {
                this.state.aggiunte.map( (item, index) => {
                  return (
                    <tr key={index}>
                      <td><button className="btn btn-danger" onClick={this.handleRemoveAggiunta} data-index={index}><i className="fas fa-trash"></i></button></td>
                      <td>{item.name}</td>
                      <td style={{ textAlign: 'left'}}>€ {parseFloat(item.price).toFixed(2)}</td>
                      <td style={{ textAlign: 'left'}}>{parseInt(item.max)}</td>
                    </tr>
                  );
                })
              }
            </tbody>
            
          </table>
        </div>
      </div>
    );
  }
}
