import React, { useEffect } from 'react'
import { Categories, mockData } from '../assrts/mockData'
import InfoSection from '../components/InfoSection'
import CategoriezSection from '../components/CategoriezSection'
import { setProducts } from '../redux/productSlice'
import { useDispatch, useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'
import Shop from './Shop'

const Home = () => {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.product)

    useEffect(() => {
        dispatch(setProducts(mockData))
    }, [dispatch])

    return (
        <div className="">
            <div className='bg-white mt-2 px-4 md:px-16 lg:px-24'>
                <div className="mx-auto py-4 flex flex-col md:flex-row space-x-2">
                    <div className="w-full md:w-3/12">

                        <div className="bg-red-600 mr-2 text-white text-[15px] font-bold px-2 py-2.5">
                            SHOP BY CATEGORY
                        </div>

                        <ul className='space-y-4 bg-gray-100 mr-2 uppercase p-3 border border-gray-300'>
                            {Categories.map((category, index) => (
                                <li className='flex items-center text-sm font-medium' key={index}>
                                    <div className="w-2 h-2 border border-red-500 rounded-full mr-2"></div>
                                    {category}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="w-full md:w-9/12 mt-8 md:mt-0 h-96 relative">
                        <img src='https://i5.walmartimages.com/dfw/4ff9c6c9-b522/k2-_b1fbc73a-ef7e-4ff8-9177-ff979aa13267.v1.jpg?odnHeight=447&odnWidth=794&odnBg=&odnDynImageQuality=70' alt="" className='h-full w-full' />
                        <div className="absolute top-16 left-8">
                            <p className='text-white uppercase font-bold mb-4'>Seekers Coding School</p>
                            <h2 className='text-3xl font-bold text-white'>WELCOME TO E-SHOP</h2>
                            <p className='text-xl mt-2.5 font-bold text-white'>MILLIONS+ PRODUCTS</p>
                            <button
                                className='mt-4 bg-red-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-red-700 transition cursor-pointer'
                            >Shop Now</button>
                        </div>
                    </div>
                </div>
                <InfoSection />
                <CategoriezSection />

                <div className="">
                    <h2 className='my-10 text-red-600 font-bold text-4xl'>Top Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 h-fit">
                        {products.products.slice(0, 5).map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
            <Shop />
        </div>
    )
}

export default Home