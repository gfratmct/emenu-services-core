import React from "react";
import axios from 'axios';

// components
import Cover from '../components/Cover';

export default class AdminPanel extends React.Component {
  constructor() {
    super();

    this.handleOnChangeOptions = this.handleOnChangeOptions.bind(this);
    this.handleSubmitNote = this.handleSubmitNote.bind(this);
    this.handleSubmitOptions = this.handleSubmitOptions.bind(this);
    this.handleOnChange = this.handleOnChange.bind(this);

    this.state = {
      products  : '',
      productsCons  : '',
      orders  : '',
      id  : '',
      risto: false,
      bar: false,
      order: false,
      notetext: '',
      notes: [],
      info: [{ _id: '', statusRistorante: false, statusOrder: false, statusBar:false }],
      _csrf: $('meta[name="csrf"]').attr('content')
    };
  }

  componentWillMount() {
    axios.get('/api/informations', {
      headers: {
        'CSRF-Token': this.state._csrf
      }
    })
      .then(res => {
        this.setState({ id: res.data[0].id });
        this.setState({ risto: res.data[0].statusRistorante });
        this.setState({ bar: res.data[0].statusBar });
        this.setState({ order: res.data[0].statusOrder });
      })
      .catch(err => console.log(err));

    axios.get('/api/notes', {
        headers: {
          'CSRF-Token': this.state._csrf
        }
      })
        .then(res => {
          let notes = res.data.map((item, index) => {
            return (
              <div key={index} className="col-md-3" style={{ marginTop: 10 }}>
                <div className="card-category">
                  <p>{ item.name }</p>
                  <a href={ '/api/notes/remove/'+item.id }>
                    <i className="fas fa-times"></i>
                  </a>
                </div>
              </div>
            );
          });
          this.setState({ notes: notes });
        })
        .catch(err => console.log(err));
  }

  handleSubmitOptions(e) {
    e.preventDefault();
    axios.post('/api/informations/edit', {
        id: this.state.id,
        risto: this.state.risto,
        bar: this.state.bar,
        order: this.state.order
      },
      {
        headers: {
          'CSRF-Token': this.state._csrf
        }
    })
      .then(res => location.reload())
      .catch(err => console.log(err));
  }
  
  handleOnChangeOptions(e) {
    this.setState({ [e.target.name]: e.target.checked });
  }

  handleOnChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleSubmitNote() {
    axios.post('/api/notes/add', this.state, {
      headers: {
        'CSRF-Token': this.state._csrf
      }
    })
      .then(res => console.log(res))
      .catch(err => console.log(err));
  }

	render() {
		return (
      <main className="main-app">
        <div className="container">
          
          <div className="evidence-options">
            <div className="row">
              <div className="col-md-4">
                <a href="/ordini" style={{ textDecoration: 'none' }}>
                  <div className="card-evidence orders-card">
                    <h1>Ordini</h1>
                  </div>
                </a>
              </div>

              <div className="col-md-4">
                <a href="/products" style={{ textDecoration: 'none' }}>
                  <div className="card-evidence products-card">
                    <h1>Prodotti</h1>
                  </div>
                </a>
              </div>

              <div className="col-md-4">
                <a href="/categories" style={{ textDecoration: 'none' }}>
                  <div className="card-evidence categories-card">
                    <h1>Categorie</h1>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <hr/>

          {/* Services Status */}
          <div className="services-status-controller">
            <h1>Stato dei servizi</h1>
            <form onSubmit={ this.handleSubmitOptions }>
              <div className="row" style={{ alignItems: 'center' }}>
                <input type="hidden" name="id" value={this.state.id} />
                <div className="col-md-3 pt-1 pb-1 pr-1">
                  <label htmlFor="risto">
                    <input className="mr-2" type="checkbox" name="risto" id="risto" onChange={ this.handleOnChangeOptions } checked={this.state.risto}/>
                    Ristorante ({ this.state.risto ? 'Attivo' : 'Non attivo' })
                  </label>
                </div>
                <div className="col-md-3 p-1">
                  <label htmlFor="bar">
                    <input className="mr-2" type="checkbox" name="bar" id="bar" onChange={ this.handleOnChangeOptions } checked={this.state.bar}/>
                    Bar ({ this.state.bar ? 'Attivo' : 'Non attivo' })
                  </label>
                </div>
                <div className="col-md-3 p-1">
                  <label htmlFor="order">
                    <input className="mr-2" type="checkbox" name="order" id="order" onChange={ this.handleOnChangeOptions }  checked={this.state.order}/>
                    Ordini ({ this.state.order ? 'Attivo' : 'Non attivo' })
                  </label>
                </div>
                <div className="col-md-3">
                  <input type="submit" value="Modifica Valori" className="btn btn-block btn-success" />
                </div>
              </div>
            </form>
          </div>
          
          <hr/>

          {/* Notes */}
          <div className="notes-section">
            <h1>Note</h1>
            {/* Form new note */}
            <form onSubmit={ this.handleSubmitNote }>

              <div className="row">
                <div className="col-md-9">
                  <label htmlFor="notetext">Nota</label>
                  <input type="text" maxLength="225" className="form-control" name="notetext" id="notetext" onChange={ this.handleOnChange } />
                </div>
                <div className="col-md-3">
                  <label htmlFor="">&nbsp;</label>
                  <input type="submit" value="Aggiungi" className="btn btn-primary btn-block"/>
                </div>
              </div>

            </form>

            <hr/>

            <div className="row">
              { this.state.notes }
            </div>
          </div>
        </div>
      </main>
		);
	}
}
