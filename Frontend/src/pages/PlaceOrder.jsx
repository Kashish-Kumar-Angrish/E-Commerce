import { useState } from "react"
import { useNavigate } from "react-router-dom"
import CartTotal from "../components/CartTotal"
import Title from "../components/Title"
import { SiRazorpay, SiStripe } from "react-icons/si"

const PlaceOrder = () => {

    const [method, setMethod] = useState('cod');
    const navigate = useNavigate();

    return (
        <div className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 border-top'>
            {/* ------------------leftside----------------- */}
            <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">

                <div className="text-xl sm:text-2xl my-3 ">
                    <Title text1={'DELIVERY'} text2={'INFORMATION'}/>
                </div>
                <div className="flex gap-3">
                    <input className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="" placeholder="First name" />
                    <input className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="" placeholder="Last name" />
                </div>
                    <input className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="email" name="" placeholder="email address" />
                    <input className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="" placeholder="street" />
                <div className="flex gap-3">
                    <input className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="" placeholder="City" />
                    <input className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="" placeholder="State" />
                </div>
                <div className="flex gap-3">
                    <input className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="number" name="" placeholder="Zipcode" />
                    <input className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="" placeholder="Country" />
                </div>
                    <input className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="number" name="" placeholder="phone" />

            </div>

            {/* -------------------------- Right Side ---------------------------- */}
            <div className="mt-8">
                <div className="mt-8 min-w-80" >
                    <CartTotal />
                </div>
                <div className="mt-12">
                    <Title text1={'PAYMENT'} text2={'METHOD'}/>
                    {/** -------------------------Payment Method Selection------------------- */}
                    <div className="flex gap-3 flex-col lg:flex-row">
                        <div onClick={()=>setMethod('stripe')} className="flex item-center gap-3 border p-2 px-3 cursor-pointer">
                            <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe'? 'bg-green-400' : ''} `}></p>
                            <SiStripe className="h-8 w-16 text-[#635BFF]" title="Stripe" />
                        </div>
                        <div onClick={()=>setMethod('rezorpay')} className="flex item-center gap-3 border p-2 px-3 cursor-pointer">
                            <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'rezorpay' ? 'bg-green-400' : ''} `}></p>
                            <SiRazorpay className="h-8 w-16 text-[#635BFF]" title="Stripe" />
                        </div>
                        <div onClick={()=>setMethod('cod')} className="flex item-center gap-3 border p-2 px-3 cursor-pointer">
                            <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod'? 'bg-green-400' : ''} `}></p>
                            <p className="text-gray-500 text-sm font-medium mx-4">CASH ON DELIVERY</p>
                        </div>
                    </div>

                    <div className="w-full text-end mt-8">
                        <button onClick={()=>navigate('/orders')} className="bg-black text-white px-16 py-3 text-sm">PLACE ORDER</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PlaceOrder
