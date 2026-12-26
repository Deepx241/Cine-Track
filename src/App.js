import React, { Component } from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import MovieDetails from './pages/MovieDetails';
import Login from './pages/login';
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import Signup from './pages/Signup';
import Home from './pages/Home';
import Watchlist from './pages/Watchlist';
export default class App extends Component {
    render() {
        return (
            <BrowserRouter>
                <Switch>

                    <Route exact path="/Login" component={Login} />
                    <Route exact path="/Signup" component={Register} />
                    <Route exact path="/register" component={Register} />
                    <Route exact path="/watchlist" component={Watchlist} />
                    <Route exact path="/dashboard" component={Dashboard} />
                    <Route exact path="/Home" component={Home} />
                    <Route exact path="/movie/:id" component={MovieDetails} />
                    <Redirect exact from="/" to="/Login" />

                </Switch>
            </BrowserRouter>
        );
    }
}