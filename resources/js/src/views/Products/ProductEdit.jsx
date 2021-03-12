import React from "react";
import axios from "axios";
import { createImportSpecifier } from "typescript";

export default class ProductEdit extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      _id: props.match.params.id,
      error: '',
      name: '',
      description: '',
      price: '',
      categoryId: null,
      cons: false,
      a_name: '',
      a_price: '',
      a_max: '',
      others: [],
      categories: null,
      _csrf: $('meta[name="csrf"]').attr('content')
    };

    // for access 'this'
    this.handleOnChange = this.handleOnChange.bind(this);
    this.handleAddAggiunta = this.handleAddAggiunta.bind(this);
    this.handleRemoveAggiunta = this.handleRemoveAggiunta.bind(this);
    this.handleCreate = this.handleCreate.bind(this);
  }

  async componentWillMount() {
    let product = await axios.get("/api/products/get/"+this.state._id, this.state, {
      headers: {
        'CSRF-Token': this.state._csrf
      }
    });

    let data = product.data;
    
    console.log(data[0]);
    this.setState({ name: data[0].name })
    this.setState({ description: data[0].description })
    this.setState({ price: data[0].price })
    this.setState({ categoryId: data[0].categoryId })
    this.setState({ cons: data[0].cons })
    this.setState({ others: data[0].others == undefined ? [] : data[0].others })

    const categories = await axios.get('/api/categories');
    const dateCategories = categories.data;

    let categoriesMap = dateCategories.map((item, index) => {
      return (
        <option key={index} value={item._id}>{item.name}</option>
      );
    });

    this.setState({ categories: categoriesMap });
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
  async handleCreate(e) {
    e.preventDefault();
    const { data } = await axios.post("/api/products/edit/"+this.state._id, {
      name: this.state.name,
      description: this.state.description,
      price: this.state.price,
      categoryId: this.state.categoryId,
      cons: this.state.cons,
      others: this.state.others
    }, {
      headers: {
        'CSRF-Token': this.state._csrf
      }
    });

    if ( data.ok ) {
      return window.location.href = '/products';
    }
    return this.setState({ error: data.msg });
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
    if (e.target.name == 'cons') {
      this.setState({ cons: !this.state.cons });
      return ;
    } 

    this.setState({ [e.target.name]: e.target.value });
    return ;
  }

  handleAddAggiunta() {
    let data = this.state.others;
    
    data.push({
      name: this.state.a_name,
      price: isNaN(parseFloat(this.state.a_price)) ? 0 : this.state.a_price,
      max: isNaN(parseInt(this.state.a_max)) ? 0 : this.state.a_max,
    });

    this.setState({
      a_name: '',
      a_price: '',
      a_max: '',
      others: data
    });
  } 

  handleRemoveAggiunta(e) {
    let data = this.state.others;

    data.splice(e.target.dataset.index ,1);

    this.setState({
      others: data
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
              {
                this.state.categoryId != null && this.state.categories != null ?
                <select defaultValue={this.state.categoryId} className="form-control" name="categoryId" id="cat-product" onChange={ this.handleOnChange }>
                <option value="">Seleziona una catagoria</option>
                {this.state.categories}
              </select>
              : null}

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
                this.state.others.map( (item, index) => {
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
