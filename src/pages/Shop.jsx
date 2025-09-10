import React from 'react'
import ProductCard from '../components/ProductCard'
import { useSelector } from 'react-redux'

const Shop = () => {
    const products = useSelector((state) => state.product)
    return (
        <div>
            <div className="mx-auto py-12 px-4 md:px-16 lg:px-24 mb-5">
                <h2 className='my-10 text-red-600 font-bold text-4xl'>Shop</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 h-fit">
                    {products.products.slice(0, 10).map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Shop