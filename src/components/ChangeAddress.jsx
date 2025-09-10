import React, { useState } from 'react'

const ChangeAddress = ({ setAddress, setIsModelOpen }) => {
    const [newAddress, setNewAddress] = useState("")
    const onClose = () => {
        setAddress(newAddress)
        setIsModelOpen(false)
    }
    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Change Shipping Address</h3>
            <input
                type="text"
                placeholder='Enter new address'
                onChange={(e) => setNewAddress(e.target.value)}
                className="w-full px-4 py-2 mb-6 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-600"
            />
            <div className="flex justify-end space-x-4">
                <button
                    onClick={() => setIsModelOpen(false)}
                    className="px-4 py-2 rounded bg-gray-300 text-gray-700 hover:bg-gray-400 transition"
                >
                    Cancel
                </button>
                <button
                    onClick={onClose}
                    className="px-4 py-2 rounded bg-red-600 text-white font-semibold hover:bg-red-700 transition"
                >
                    Save Address
                </button>
            </div>
        </div>
    )
}

export default ChangeAddress