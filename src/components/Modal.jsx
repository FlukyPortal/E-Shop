import React from 'react'

const Modal = ({ isModelOpen, setIsModelOpen, children }) => {
    if (!isModelOpen) return null;
    return (
        <div className="fixed inset-0 bg-[#0000008a] bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-md w-full relative p-6">
                <button
                    className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 text-2xl font-bold focus:outline-none"
                    onClick={() => setIsModelOpen(false)}
                    aria-label="Close modal"
                >
                    &times;
                </button>
                <div>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default Modal