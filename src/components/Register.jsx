import React, { useState } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const SignUp = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreeToTerms: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle sign up logic here
        console.log('Sign up submitted:', formData);
    };

    return (
        <div className="min-h-screen bg-[#dadada] flex items-center justify-center p-4">

            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <div className="flex">
                    <Link to="/">
                        <button className="w-full flex items-center border border-red-600 text-black py-2 px-2 rounded-full cursor-pointer">
                            <FaArrowLeft />
                        </button>
                    </Link>
                    <h2 className="text-2xl font-bold text-black mb-6 text-center ml-15">Create Account</h2>

                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-black mb-2 font-medium">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="email" className="block text-black mb-2 font-medium">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="password" className="block text-black mb-2 font-medium">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            required
                        />
                    </div>

                    <div className="mb-6">
                        <label htmlFor="confirmPassword" className="block text-black mb-2 font-medium">Confirm Password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            required
                        />
                    </div>

                    <div className="flex items-center mb-6">
                        <input
                            type="checkbox"
                            id="agreeToTerms"
                            name="agreeToTerms"
                            checked={formData.agreeToTerms}
                            onChange={handleChange}
                            className="mr-2 h-4 w-4 text-red-600 focus:ring-red-500 border-black rounded"
                        />
                        <label htmlFor="agreeToTerms" className="text-black text-sm">
                            I agree to the <a href="#" className="text-red-600 hover:text-red-800">Terms and Conditions</a>
                        </label>
                    </div>

                    <div className="mb-6">
                        <button
                            type="submit"
                            className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition duration-150"
                        >
                            Sign Up
                        </button>
                    </div>
                </form>

                <div className="text-center pt-4 border-t border-gray-300">
                    <span className="text-black">Already Have an Account?</span>
                    <Link to='/login'><button className="ml-2 text-red-600 hover:text-red-800 font-medium">Login</button></Link>
                </div>
            </div>
        </div>
    );
};

export default SignUp;