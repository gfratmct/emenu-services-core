import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

// components
import Navbar from './components/Navbar';

// views
import LoginPanel from "./views/LoginPanel";
import AdminPanel from "./views/AdminPanel";

// orders
import ListOrders from "./views/Orders/ListOrders";
import CheckOrdine from "./views/Orders/CheckOrdine";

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

export default class App extends React.Component {
  render() {
    return (
      <>
        <section className="top-page">
          <Navbar />
        </section>
        <Router>
          <Switch>
            <Route exact path="/" component={AdminPanel} />
            <Route exact path="/login" component={LoginPanel} />

            <Route exact path="/products" component={ProductList} />
            <Route exact path="/products/add" component={ProductAdd} />
            <Route exact path="/products/edit/:id" component={ProductEdit} />

            <Route exact path="/tables" component={ListTables} />
            <Route exact path="/tables/add" component={AddTable} />
            <Route exact path="/tables/edit/:id" component={EditTable} />

            <Route exact path="/ordini" component={ListOrders} />
            <Route exact path="/order/:id" component={CheckOrdine} />
            
            <Route exact path="/categorie" component={CategoriesPanel} />
          </Switch>
        </Router>
      </>
    );
  }
}

if (document.getElementById("root")) {
  ReactDOM.render(<App />, document.getElementById("root"));
}
