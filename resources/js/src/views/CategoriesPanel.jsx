import React from "react";
import axios from 'axios';

export default class CategoriesPanel extends React.Component {
  constructor() {
    super();

    this.handleOnchange = this.handleOnchange.bind(this);
    this.handleSubmitCategory = this.handleSubmitCategory.bind(this);

    this.state = {
      category  : '',
      categories: [],
      _csrf: $('meta[name="csrf"]').attr('content')
    };
  }

  componentWillMount() {
    axios.get('/api/categories', {
      headers: {
        'CSRF-Token': this.state._csrf
      }
    })
      .then(res => {
        let categories = res.data.map((item, index) => {
          return (
            <div key={index} className="col-md-3" style={{ marginTop: 10 }}>
              <div className="card-category">
                <p>{ item.name }</p>
                <a href={ '/api/categories/remove/'+item._id }>
                  <i className="fas fa-times"></i>
                </a>
              </div>
            </div>
          );
        });
        this.setState({ categories: categories });
      })
      .catch(err => console.log(err));
  }

  handleOnchange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleSubmitCategory(e) {
    axios.post('/api/categories/add', this.state, {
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
          {/* Categories */}
          <div className="category-section">
            <h1>Categorie</h1>
            {/* Form new note */}
            <form onSubmit={ this.handleSubmitCategory }>

              <div className="row">
                <div className="col-md-9">
                  <label htmlFor="category">Nome categoria</label>
                  <input type="text" maxLength="225" className="form-control" name="category" id="category" onChange={ this.handleOnchange } />
                </div>
                <div className="col-md-3">
                  <label htmlFor="">&nbsp;</label>
                  <input type="submit" value="Aggiungi" className="btn btn-primary btn-block"/>
                </div>
              </div>

            </form>

            <hr/>

            <div className="row">
              { this.state.categories }
            </div>
          </div>
        </div>
      </main>
		);
	}
}
