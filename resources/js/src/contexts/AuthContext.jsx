import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = React.createContext();

const AuthProvider = (props) => {
	const [isAuth, setIsAuth] = useState(false);
	const [isAdmin, setIsAdmin] = useState(null);

	useEffect(() => {
		const call = async () => {
			const { data } = await axios.get('/auth');
			console.log(data)
			if (data.id !== false) {
				setIsAdmin(data.data.isAdmin);
				setIsAuth(true);
			}
		}
		call();
	}, []);


	const login = async (body, csrf) => {
		try {
			const { data } = await axios.post("/api/user/login", body, {
				headers: {
					'CSRF-Token': csrf
				}
			});

			if (!data.ok) {
				return false;
			}
	
			setIsAuth(true);
			setIsAdmin(data.data.isAdmin);
	
			return true;
		} catch (err) {
			return false;
		}
	}


	return (
		<AuthContext.Provider value={{ login, isAuth, isAdmin }} {...props} />
	)
}

const useAuth = () => React.useContext(AuthContext);
export { AuthProvider, useAuth };