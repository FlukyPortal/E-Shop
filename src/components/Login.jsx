import React, { useState } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic here
        console.log('Login submitted:', { email, password, rememberMe });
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
                    <h2 className="text-2xl font-bold text-black mb-6 text-center ml-30">Login</h2>

                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-black mb-2 font-medium">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="password" className="block text-black mb-2 font-medium">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            required
                        />
                    </div>

                    <div className="flex justify-between items-center mb-6">
                        <label htmlFor="remember" className="flex items-center text-black">
                            <input
                                type="checkbox"
                                id="remember"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="mr-2 h-4 w-4 text-red-600 focus:ring-red-500 border-black rounded"
                            />
                            <span>Remember Me</span>
                        </label>
                        <a href="#" className="text-red-600 hover:text-red-800 text-sm font-medium">Forgot Password?</a>
                    </div>

                    <div className="mb-6">
                        <button
                            type="submit"
                            className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition duration-150"
                        >
                            Login
                        </button>
                    </div>
                </form>

                <div className="text-center pt-4 border-t border-gray-300">
                    <span className="text-black">Don't Have an Account?</span>
                    <Link to="/register">
                        <button className="ml-2 text-red-600 hover:text-red-800 font-medium">Sign Up</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;