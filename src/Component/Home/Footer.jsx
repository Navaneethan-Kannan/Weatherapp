import React from 'react'
import '../Style/Navbar.css'
import { Link } from 'react-router-dom'



export default function Footer() {
    return (
        <div>
            <footer class="footer" id='Footer'>
                <div class="footer-container">
                    <div class="footer-section">
                        <h3>About Us</h3>
                        <p>India Weather Forecast, with current conditions, wind, air quality, and what to expect for Today's.,</p>
                    </div>
                    <div class="footer-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#">Home</a></li>
                            <li><Link  to="./Weather">Weather</Link></li>        
                            <li><a href="#Product">Products</a></li>
                            <li><a href="#Footer">Contact</a></li>
                        </ul>
                    </div>
                    <div class="footer-section">
                        <h3>Contact Us</h3>
                        <div class="social-icons">
                            <h6>Phone:+91  9159287002</h6>
                            <h6>Address: No: 28, New Perungalathur, Chennai</h6>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; 2025 All rights reserved.</p>
                </div>
            </footer>

        </div>
    )
}
