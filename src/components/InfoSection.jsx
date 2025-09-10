import React from 'react'
import { FaHeadset, FaLock, FaMoneyBillWave, FaShippingFast, FaTag } from 'react-icons/fa'

const InfoSection = () => {
    const infoitems = [
        {
            id: 1,
            icon: <FaShippingFast className='text-3xl text-red-500' />,
            title: "Free Shipping",
            description: "On orders over $50",
        },
        {
            id: 2,
            icon: <FaHeadset className='text-3xl text-red-500' />,
            title: "24/7 Support",
            description: "Customer support",
        },
        {
            id: 3,
            icon: <FaLock className='text-3xl text-red-500' />,
            title: "Secure Payment",
            description: "100% secure payment",
        },
        {
            id: 4,
            icon: <FaMoneyBillWave className='text-3xl text-red-500' />,
            title: "Money Back Guarantee",
            description: "30 days money back",
        },
        {
            id: 5,
            icon: <FaTag className='text-3xl text-red-500' />,
            title: "Discount Coupons",
            description: "Save up to 25%",
        },
    ]
    return (
        <div className='bg-white pb-8 pt-12'>
            <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 max-w-7xl">
                {infoitems.map((item) => (
                    <div key={item.id} className="flex flex-col text-center items-center space-x-4 p-4 rounded-lg shadow-2xl border bg-[#eeeeee] cursor-pointer border-b border-gray-300 transform transition-transform duration-300 hover:scale-105">
                        {item.icon}
                        <h3 className='mt-4 text-[15px] font-semibold'>{item.title}</h3>
                        <p className='text-gray-500'>{item.description}</p>
                    </div>

                ))}
            </div>
        </div>
    )
}

export default InfoSection