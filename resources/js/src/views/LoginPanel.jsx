import React from "react";
import axios from "axios";

export default class LoginPanel extends React.Component {
  constructor() {
    super();

    this.state = {
      error: '',
      email: '',
      password: '',
      _csrf: $('meta[name="csrf"]').attr('content')
    };

    // for access 'this'
    this.handleOnChange = this.handleOnChange.bind(this);
    this.handleLogin = this.handleLogin.bind(this);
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
  handleLogin(e) {
    e.preventDefault();
		
    axios.post("/api/user/login", this.state, {
      headers: {
        'CSRF-Token': this.state._csrf
      }
    })
      .then(res => {
        if ( res.data.ok ) {
          return window.location.href = '/';
        }

        return this.setState({ error: 'Username o Password errati. Riprova.' });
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

  render() {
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
            this.state.error == '' ? '' :
            <div className="alert alert-danger">
              <strong>{ this.state.error }</strong>
            </div>
          }
          <form onSubmit={ this.handleLogin }>
            <input type="hidden" name="_csrf" value={ this.state._csrf } />
            <label htmlFor="username">Username</label>
            <input className="form-control" type="email" required id="email" name="email" onChange={ this.handleOnChange } />

            <label htmlFor="password">Password</label>
            <input className="form-control" type="password" required id="password" name="password" onChange={ this.handleOnChange } />
            <input type="submit" value="Send" className="btn btn-primary" style={{ width: 200, marginTop: 20 }} />
          </form>
        </div>
      </div>
    );
  }
}
