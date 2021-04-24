import React from 'react';
import axios from 'axios';

export default class EditTable extends React.Component {
	constructor(props) {
		super(props);

		this.state = {
			_id: props.match.params.id,
			error: '',
			name: '',
			access_code: '',
      _csrf: $('meta[name="csrf"]').attr('content')
		}

		this.handleCreate = this.handleCreate.bind(this);
		this.handleOnChange = this.handleOnChange.bind(this);
	}

	async componentDidMount() {
		const { data } = await axios.get('/api/tables/single/'+this.state._id, {
			headers: {
        'CSRF-Token': this.state._csrf
      }
		});

		this.setState({ name: data.name });
		this.setState({ access_code: data.access_code });
	}

	async handleCreate(e) {
		e.preventDefault();

		const { data } = await axios.post('/api/tables/edit/'+this.state._id, {
			name: this.state.name,
			access_code: this.state.access_code
		},
		{
			headers: {
        'CSRF-Token': this.state._csrf
			}
		});

		if (data.ok) {
      return window.location.href = '/tables';
		}

    return this.setState({ error: data.msg });
	}

	handleOnChange(e) {
    this.setState({ [e.target.name]: e.target.value });
    return;
  }

	render() {
		return (
			<div className="container mt-5">
				<form onSubmit={this.handleCreate}>
					<div className="row">
						<div className="col-md-6">
							<label htmlFor="name">Nome/Numero tavolo</label>
							<input type="text" class="form-control" value={this.state.name} name="name" id="name" required onChange={this.handleOnChange} />

							<input type="submit" value="Conferma" className="btn btn-success mt-2" />
						</div>
						<div className="col-md-6">
							<label htmlFor="access_code">Codice Sicurezza</label>
							<input type="text" class="form-control" value={this.state.access_code} name="access_code" id="access_code" required onChange={this.handleOnChange} />
						</div>
					</div>
				</form>
			</div>
		)
	}
}