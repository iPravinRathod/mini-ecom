import React, { useEffect, useState } from 'react'

export default function Home() {
    const [prodcuts, setProducts] = useState([]);

    const getProducts = async () => {
        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        setProducts(data.products);
    }

    useEffect(() => {
        getProducts();
    }, [])

    return (
        <div className="text-center p-5">

            <h1 className='font-bold text-[40px]'>Our Products</h1>
            <div className='max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-5'>
                {
                    prodcuts.length > 0 ?
                        prodcuts.map((item, index) => {
                            return (
                                <div className='shadow-lg' key={index}>
                                    <img src={item.thumbnail} alt="" />
                                    <h3 className='text-center'>{item.title}</h3>
                                </div>
                            )
                        })
                        : 'No Products Found'
                }

            </div>
        </div>
    )
}
