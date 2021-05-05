import React from 'react';
import ReactDOM from 'react-dom';
import RouteApp from './RouteApp';
import { AuthProvider } from './contexts/AuthContext';

const App = () => {
	return (
		<React.StrictMode>
			<AuthProvider>
				<RouteApp />
			</AuthProvider>
		</React.StrictMode>
	)
}

if (document.getElementById("root")) {
	ReactDOM.render(<App />, document.getElementById("root"));
}