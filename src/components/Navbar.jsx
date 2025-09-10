import React, { useState } from 'react'
import { FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import Login from './Login'
import { setSearchTerm } from '../redux/productSlice'
const Navbar = () => {
    const products = useSelector((state) => state.cart.products)
    const [search, setSearch] = useState()
    const dispatch = useDispatch()
    const navigation = useNavigate()
    const handleSearch = (e) => {
        e.preventDefault()
        dispatch(setSearchTerm(search))
        navigation('/filter-data')
    }
    return (
        <div className='bg-white shadow-md py-2 sticky'>
            <div className="container mx-auto px-0 md:px-16 lg:px-24 py-4 flex justify-between gap-10 items-center">
                <div className="font-bold">
                    <Link className='text-[20px] uppercase' to="/">E-Shop</Link>
                </div>
                <div className="flex-1 mx-4">
                    <form onSubmit={handleSearch} className='flex items-center space-x-2'>
                        <input className='w-full rounded-2xl border-0 bg-[#cfcfcf] py-2 px-4' type="text" placeholder='Search Here' />
                        <FaSearch className=' text-red-500' onChange={(e) => setSearch(e.target.value)} />
                    </form>
                </div>

                <div className="flex relative items-center space-x-4">
                    <Link to="/cart"><FaShoppingCart className='text-2xl' />
                        {products.length > 0 && (
                            <span
                                className='absolute bottom-5 left-4 bg-red-600 font-bold w-4 h-4 text-[12px] flex items-center justify-center text-white rounded-full'>
                                {products.length}
                            </span>
                        )}
                    </Link>
                    <Link to='/login'>
                        <button className='hidden md:block bg-red-600 text-white py-1 px-5 rounded-2xl'>Login</button>
                    </Link>
                    <button className='hidden md:hidden'><FaUser /></button>
                </div>
            </div>
            <div className="links flex justify-center space-x-6 font-medium uppercase py-2 text-sm md:text-base">
                <Link className='hover:underline' to="/">Home</Link>
                <Link className='hover:underline' to="/shop">Shop</Link>
                <Link className='hover:underline' to="/">Contact</Link>
                <Link className='hover:underline' to="/">About</Link>
            </div>
        </div>
    )
}

export default Navbar