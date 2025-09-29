import React from 'react'
import '../Style/Navbar.css'
import Aboutimg from '../../assets/AboutUs.jpg'
import { Link } from 'react-router-dom'


export default function Product() {
    return (
        <div className="carbackground" id="Product">
            <div className="overlay"></div>

            <div className="card-container">
                <div className="custom-card">
                    <h2>Weather</h2>
                    <p>
                        India Weather Forecast, with current conditions, wind, air quality, and what to expect for Today's
                    </p>
                    <Link to="/weather">Learn More</Link>
                </div>

                <div className="custom-card">
                    <h2>Products</h2>
                    <p>
                        We will be launching our new online shopping site shortly..
                    </p>
                    <a href="#">Learn More</a>
                </div>
            </div>
        </div>

    )
}
