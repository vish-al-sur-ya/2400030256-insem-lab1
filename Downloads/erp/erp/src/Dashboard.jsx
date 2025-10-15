import React, { Component } from 'react';
import './Dashboard.css';
import WeatherApp from './WeatherApp.jsx';

class Dashboard extends Component {
    render() {
        return (
            <div>
                <h1>Welcome</h1>
                <WeatherApp />
            </div>
        );
    }
}

export default Dashboard;
