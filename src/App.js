import React, { Component } from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';

export default class App extends Component {
    render() {
        return (
            <BrowserRouter>
                <Switch>

                    <Route exact path="/Login" component={Login} />

                    <Route exact path="/Signup" component={Signup} />

                    <Route exact path="/Home" component={Home} />

                    <Redirect exact from="/" to="/Login" />

                </Switch>
            </BrowserRouter>
        );
    }
}