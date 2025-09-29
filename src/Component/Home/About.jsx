import React from 'react'
import Aboutimg from '../../assets/AboutUs.jpg'
import '../Style/Navbar.css'


export default function About() {
    return (
        <div>
            <section className="mt-0 mb-5">
                <div className="container">
                    <h1 className="heading" id='about'>About Navani</h1>
                    <div className="row align-items-center align-content-center">
                        <div className="col-md-6">
                            <h6 className="paraheading">A fully evolved partnership between the man and the machine!</h6>                          
                            <p className="paratext">Get ready for an intuitive and interactive relationship between human and humanoid that is enhanced by our spectacular platform and technologies such as AI and NLP that augment and expand user interaction like never before.</p>
                            <p className="paratext">Providing the publishing industry with our AI-assisted one platform in order to increase efficiency.</p>
                        </div>
                        <div className="col-md-6">
                            <img src={Aboutimg} className="w-100" />
                        </div>
                    </div>
                </div>
            </section>    </div>
    )
}
