import React from 'react'
import { FaStar } from 'react-icons/fa'
import { addToCart } from '../redux/cartSlice'
import { useDispatch } from 'react-redux'

const ProductCard = ({ product }) => {

    const dispatch = useDispatch()

    const handleAddToCart = (e, product) => {
        e.stopPropagation()
        e.preventDefault()
        dispatch(addToCart(product))
        alert('Product Added Successfully')
    }
    return (
        <div className='p-5 h-fit w-fit border border-gray-200 rounded-lg shadow-2xl'>
            <img src={product.image} alt={product.title} className='w-[200px]' />

            <div className="flex text-amber-400">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
            </div>

            <h3 className='text-[15px] font-bold'>{product.title}</h3>
            <p className='font-bold text-red-600'>${product.price}</p>
            <div className="w-full">
                <span
                    className='cursor-pointer w-full flex justify-center py-2 rounded-2xl bg-red-600 text-[15px] text-white mt-2 font-bold'
                    onClick={(e) => handleAddToCart(e, product)}
                >
                    Add to cart
                </span>
            </div>
        </div>
    )
}

export default ProductCard