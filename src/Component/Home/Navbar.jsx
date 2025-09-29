import React from 'react'
import '../Style/Navbar.css'
import navimg from '../../assets/weatherlogo.png'
import { useNavigate, Link } from 'react-router-dom'


export default function Navbar() {

const Navlogin = useNavigate()

    return (
        <>
            <div>
                <nav class="navbar navbar-expand-sm navbgcolor">
                    <img src={navimg} alt="" className='ms-3  pe-4' style={{height:"50px", borderRadius:"20px"}}/>
                    <div class="container-fluid">
                        <ul class="navbar-nav">
                            <li class="nav-item">
                                <a class="nav-link navtext" href="#">Home</a>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link navtext" to="./Weather">Weather</Link>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link navtext" href="#Product">Products</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link navtext" href="#about">About Us</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link navtext" href="#Footer">Contact</a>
                            </li>
                        </ul>
                        <button onClick={()=> Navlogin('/Register')}>Login</button>
                    </div>
                </nav>

            </div>
        </>
    )
}
