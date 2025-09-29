import React, { useState } from 'react';
import '../Style/Register.css'
import { Navigate, useNavigate } from 'react-router-dom';

import axios from 'axios'

const RegisterForm = () => {
    const Navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        agree: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.agree) {
            alert("You must accept the terms and conditions.");
        }
        else {
            const result = await axios.post('http://localhost:3000/login', formData);
            console.log("Form Submitted:", result.data);

            const resresult = result.data.status;
            const resname = "regData validation failed: name: Path `name` is required."

            if (resresult) {
                alert(result.data.status)
                Navigate('/weather')


            }
            else if(result.data.currentstatus===resname){
             e.preventDefault();

                alert("Please Fill the Name")

            }
            else {
                alert(result.data.currentstatus)
            }
            // localStorage.setItem("UserDat", JSON.stringify(formData) )

            // Submit logic here

            setFormData({
                name: '',
                email: '',
                password: '',
                agree: false,
            })
        };

    }



    return (
        <div className="container body">
            <div className="card cards">
                <h6>Create your Account</h6>
                <p>Enter your details</p>

                <form onSubmit={handleSubmit}>
                    <label>Your Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"

                    />

                    <label>Your Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter password"
                        required
                    />

                    <div className="terms">
                        <input
                            type="checkbox"
                            name="agree"
                            checked={formData.agree}
                            onChange={handleChange}
                            id="terms"
                        />
                        <label htmlFor="terms">
                            I agree and accept the <a href="#">terms and conditions</a>
                        </label>
                    </div>

                    <button type="submit">Create Account</button>
                </form>

                <p className="login-text">
                    Already have an account? <a href="#">Login</a>
                </p>
            </div>
        </div>

    );
};

export default RegisterForm;
