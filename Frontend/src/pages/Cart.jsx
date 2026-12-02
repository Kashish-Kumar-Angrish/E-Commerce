import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { shopContext } from '../context/Shopcontext'
import Title from '../components/Title'
import { RiDeleteBinLine } from 'react-icons/ri'
import CartTotal from '../components/CartTotal';

const Cart = () => {

    const { currency, cartItems, updateQuantity, products } = useContext(shopContext);
    const navigate = useNavigate();

    const [cartData, setCartData] = useState([])

    useEffect(() => {

        let tempData = [];
        for (const items in cartItems) {
            for (const item in cartItems[items]) {
                if (cartItems[items][item] > 0) {
                    tempData.push({
                        _id: items,
                        size: item,
                        quantity: cartItems[items][item]
                    })
                }
            }
        }
        setCartData(tempData)
    }, [cartItems])

    return (
        <div className='border-t pt-14'>
            <div className='text-2xl mb-3'>
                <Title text1={'YOUR'} text2={'CART'} />
            </div>

            <div>
                {
                    cartData.map((item) => {

                        const productData = products.find((product) => (product._id === item._id))

                        if (!productData) return null;

                        return (
                            <div key={`${item._id}-${item.size}`} className='grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] py-4 border-b border-t text-gray-700 items-center gap-4'>
                                <div className='flex items-start gap-6'>
                                    <img
                                        className='w-16 sm:w-20'
                                        src={Array.isArray(productData.image) ? productData.image[0] : productData.image}
                                        alt={productData.name}
                                    />
                                    <div>
                                        <p className='text-xs text-lg font-medium'>{productData.name}</p>
                                        <div className='flex item-center gap-2 mt-2'>
                                            <p>{currency}{productData.price}</p>
                                            <p className='px-2 sm:px-3 sm:py-1 border bg-slate-50'>{item.size}</p>
                                        </div>
                                    </div>
                                </div>
                                <input
                                    className='border max-w-10 sm:max-w-20 px-1 sm:px-2'
                                    type="number"
                                    min={1}
                                    value={item.quantity}
                                    onChange={(e) => e.target.value === " " || e.target.value === '0' ? null : updateQuantity(item._id, item.size, Number(e.target.value))}
                                />
                                <RiDeleteBinLine
                                    className='cursor-pointer'
                                    onClick={() => updateQuantity(item._id, item.size, 0)}
                                />
                            </div>
                        )

                    })
                }
            </div>
            <div className='flex justify-end my-20'>
                <div className='w-full sm:w-[450px]'>
                    <CartTotal />
                    <div className='w-full text-end'>
                        <button
                            onClick={() => navigate('/place-order')}
                            className='bg-black text-white text-sm my-8 px-8 py-3'
                        >
                            PROCEED TO CHECKOUT
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart
