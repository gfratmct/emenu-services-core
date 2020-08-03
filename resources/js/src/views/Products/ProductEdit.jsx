import React from "react";
import axios from "axios";

export default class ProductEdit extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      _id: props.match.params.id,
      error: '',
      name: '',
      description: '',
      price: '',
      category: '',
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
    this.handleAddAggiunta = this.handleAddAggiunta.bind(this);
    this.handleRemoveAggiunta = this.handleRemoveAggiunta.bind(this);
    this.handleCreate = this.handleCreate.bind(this);
  }

  componentWillMount() {
    axios.get("/api/products/get/"+this.state._id, this.state, {
      headers: {
        'CSRF-Token': this.state._csrf
      }
    })
      .then(res => {
        this.setState({ name: res.data[0].name })
        this.setState({ description: res.data[0].description })
        this.setState({ price: res.data[0].price })
        this.setState({ category: res.data[0].category })
        this.setState({ cons: res.data[0].cons == '1' ? true : false })
        this.setState({ aggiunte: res.data[0].aggiunte == undefined ? [] : JSON.parse(res.data[0].aggiunte) })
      })
      .catch(err => console.log(err));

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
    axios.post("/api/products/edit/"+this.state._id, this.state, {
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
    this.setState({ [e.target.name]: e.target.name == 'cons' ? e.target.checked : e.target.value });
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
              <input value={this.state.name} className="form-control" type="text" name="name" id="name-product" onChange={ this.handleOnChange }/>

              <label htmlFor="price-product">Prezzo Prodotto</label>
              <input value={this.state.price} className="form-control" step="0.01" type="number" name="price" id="price-product" onChange={ this.handleOnChange }/>
            </div>
            <div className="col-md-6">
              <label htmlFor="info-product">Info Prodotto</label>
              <input value={this.state.description} className="form-control" type="text" name="description" id="info-product" onChange={ this.handleOnChange }/>

              <label htmlFor="cat-product">Categoria Prodotto</label>
              <select value={this.state.category} className="form-control" name="category" id="cat-product" onChange={ this.handleOnChange }>
                <option value="">Seleziona una catagoria</option>
                {this.state.categories}
              </select>

              <label htmlFor="cons-product"><input checked={ this.state.cons } type="checkbox" name="cons" id="cons-product" onChange={ this.handleOnChange } /> Consigliati</label>


              <input type="submit" value="Modifica" className="btn btn-primary btn-block" />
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
