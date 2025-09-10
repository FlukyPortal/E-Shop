import React from 'react'


const CategoriezSection = () => {
    const categoriez = [
        {
            id: 1,
            imageURL: 'https://img.freepik.com/free-photo/front-view-male-checking-his-phone_23-2148316184.jpg?t=st=1757417373~exp=1757420973~hmac=8d1d12174f2ad73498fd37eac276bbdf9e6fb119176d9adbc34d9dcdb8092671&w=1060',
            title: 'Men',
        },
        {
            id: 2,
            imageURL: 'https://img.freepik.com/free-photo/woman-pink-jacket-looking-camera_23-2148316471.jpg?ga=GA1.1.1845767285.1750477679&semt=ais_hybrid&w=740&q=80',
            title: 'Women'
        },
        {
            id: 3,
            imageURL: 'https://img.freepik.com/free-photo/front-view-little-boy-red-t-shirt-colorful-cap-khaki-trousers-holding-box-yellow-background_179666-1318.jpg?ga=GA1.1.1845767285.1750477679&semt=ais_hybrid&w=740&q=80',
            title: 'Kid',
        }
    ]
    return (
        <div className='mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 '>
            {categoriez.map((category, index) => (
                <div className="relative h-64 cursor-pointer transform transition-transform duration-300 hover:scale-105" key={index}>
                    <img src={category.imageURL} alt="" className='w-full h-full object-cover rounded-lg shadow-md' />
                    <div className="absolute top-20 left-12">
                        <p className='text-xl font-bold uppercase'>{category.title}</p>
                        <p className='text-gray-800 font-bold uppercase text-[12px]'>View All</p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default CategoriezSection