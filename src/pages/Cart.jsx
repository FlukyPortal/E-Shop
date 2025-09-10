import React, { useState } from 'react'
import { FaTrashAlt } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import Modal from '../components/Modal';
import ChangeAddress from '../components/ChangeAddress';
import { decreaseQuantity, increaseQuantity, removeFromCart } from '../redux/cartSlice';
const Cart = () => {

    const cart = useSelector(state => state.cart);
    const dispatch = useDispatch()
    const [address, setAddress] = useState('Main Street, 0012');
    const [isModelOpen, setIsModelOpen] = useState(false)
    return (
        <div className='mx-auto py-8 min-h-screen px-4 md:px-16 lg:px-24 bg-gray-50'>
            {cart.products.length > 0 ? (
                <div className='max-w-7xl mx-auto bg-white shadow-lg rounded-lg p-6'>
                    <h3 className="text-3xl font-extrabold mb-8 border-b border-gray-300 pb-4 text-gray-900">SHOPPING CART</h3>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="py-3 px-6 font-semibold text-gray-700 w-[40%]">Product</th>
                                    <th className="py-3 px-6 font-semibold text-gray-700 w-[15%]">Price</th>
                                    <th className="py-3 px-6 font-semibold text-gray-700 w-[20%]">Quantity</th>
                                    <th className="py-3 px-6 font-semibold text-gray-700 w-[15%]">Subtotal</th>
                                    <th className="py-3 px-6 font-semibold text-gray-700 w-[10%]">Remove</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.products.map(product => (
                                    <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                                        <td className="flex items-center py-4 px-6 space-x-4">
                                            <img src={product.image} alt={product.title} className="w-20 h-20 object-cover rounded" />
                                            <div>
                                                <h4 className="text-lg font-semibold text-gray-900">{product.title}</h4>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-gray-800">${product.price.toFixed(2)}</td>
                                        <td className="py-4 px-6 text-center">
                                            <div className="inline-flex items-center border border-gray-300 rounded">
                                                <button
                                                    onClick={() => dispatch(decreaseQuantity(product.id))}
                                                    className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-l focus:outline-none">-</button>
                                                <span className="px-4 py-1 font-medium text-gray-700">{product.quantity}</span>
                                                <button
                                                    onClick={() => dispatch(increaseQuantity(product.id))}
                                                    className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-r focus:outline-none">+</button>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 font-semibold text-red-600">${(product.quantity * product.price).toFixed(2)}</td>
                                        <td className="py-4 px-6 text-center text-red-600 hover:text-red-800 cursor-pointer">
                                            <FaTrashAlt size={18} onClick={() => dispatch(removeFromCart(product.id))} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-gray-100 p-6 rounded-lg shadow-inner">
                            <h4 className="text-lg font-semibold mb-4 text-gray-900">Shipping Address</h4>
                            <p className="text-gray-700 mb-4">Shipping to:</p>
                            <p className="text-gray-800 font-medium mb-4">{address}</p>
                            <button
                                onClick={() => setIsModelOpen(true)}
                                className="text-sm text-red-600 font-semibold hover:underline"

                            >
                                Change address
                            </button>
                        </div>

                        <div className="bg-gray-100 p-6 rounded-lg shadow-inner flex flex-col justify-between">
                            <h4 className="text-lg font-semibold mb-4 text-gray-900">Cart Totals</h4>
                            <div className="flex justify-between text-gray-700 mb-2">
                                <span>Total Items:</span>
                                <span>{cart.totalQuantity}</span>
                            </div>
                            <div className="flex justify-between text-gray-700 mb-6">
                                <span>Total Price:</span>
                                <span className="font-bold text-red-600">${cart.totalPrice.toFixed(2)}</span>
                            </div>
                            <button className="bg-red-600 text-white py-3 rounded-full font-bold hover:bg-red-700 transition">
                                CHECK OUT
                            </button>
                        </div>
                    </div>
                    <Modal isModelOpen={isModelOpen}
                        setIsModelOpen={setIsModelOpen}>
                        <ChangeAddress setAddress={setAddress} setIsModelOpen={setIsModelOpen} />
                    </Modal>
                </div>
            ) : (
                <div className='flex flex-col items-center justify-center py-20'>
                    <img
                        src="https://img.freepik.com/free-vector/man-shopping-supermarket_74855-7612.jpg?ga=GA1.1.1845767285.1750477679&semt=ais_hybrid&w=740&q=80"
                        className='h-96 mb-8'
                        alt="Empty Cart"
                    />
                    <h3 className="text-2xl font-semibold text-gray-700">Your Cart is Empty</h3>
                    <p className="text-gray-500 mt-2">Looks like you haven't added any products yet.</p>
                </div>
            )}
        </div>
    )
}

export default Cart