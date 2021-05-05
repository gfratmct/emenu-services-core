import React, { useState } from "react";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import { useAuth } from './contexts/AuthContext';

// components
import Sidebar from './components/Sidebar';

// views
import LoginPanel from "./views/LoginPanel";
import AdminPanel from "./views/AdminPanel";

// orders
import ListOrders from "./views/Orders/ListOrders";
import DetailsOrder from "./views/Orders/DetailsOrder";

// products
import ProductAdd from "./views/Products/ProductAdd";
import ProductEdit from "./views/Products/ProductEdit";
import ProductList from "./views/Products/ProductList";

// tables
import ListTables from './views/Tables/ListTables';
import AddTable from './views/Tables/AddTable';
import EditTable from './views/Tables/EditTable';

// categories
import CategoriesPanel from "./views/CategoriesPanel";
import ServicesPanel from "./views/ServicesPanel";

// users
import UsersList from './views/Users/UsersList';
import UserAdd from './views/Users/UserAdd';

const RouteApp = () => {
	const { isAuth, isAdmin } = useAuth();

	return (
		<div className="router-pages">
			<BrowserRouter>
				{isAuth ?
					<div className="wrapper-main-page">
						<section className="sidebar-wrapper">
							<Sidebar />
						</section>
						<section className="wrapper-main">
							<Switch>
								<Route exact path="/" component={AdminPanel} />

								<Route exact path="/products" component={ProductList} />
								<Route exact path="/products/add" component={ProductAdd} />
								<Route exact path="/products/edit/:id" component={ProductEdit} />

								<Route exact path="/tables" component={ListTables} />
								<Route exact path="/tables/add" component={AddTable} />
								<Route exact path="/tables/edit/:id" component={EditTable} />

								<Route exact path="/orders" component={ListOrders} />
								<Route exact path="/orders/:id" component={DetailsOrder} />

								<Route exact path="/categories" component={CategoriesPanel} />
								<Route exact path="/services" component={ServicesPanel} />


								{
									isAdmin ?
									<Switch>
										<Route exact path="/admin/users" component={UsersList} />
										<Route exact path="/admin/users/add" component={UserAdd} />
									</Switch>
									: null
								}
							</Switch>
						</section>
					</div>
					:
					<Switch>
						<Route exact path="/login" component={LoginPanel} />
					</Switch>
				}
			</BrowserRouter>
		</div>
	);
}

export default RouteApp;
