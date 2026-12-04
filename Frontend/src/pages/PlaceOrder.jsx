import { useState } from "react"
import { useNavigate } from "react-router-dom"
import CartTotal from "../components/CartTotal"
import Title from "../components/Title"
import { SiRazorpay, SiStripe } from "react-icons/si"
import { useContext } from "react"
import { shopContext } from "../context/Shopcontext"
import axios from "axios"
import { toast } from "react-toastify"
import RazorpayUnavailable from "../components/RazorpayUnavailable"

const PlaceOrder = () => {

    const navigate = useNavigate();
    const {backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products} = useContext(shopContext);
    const [method, setMethod] = useState('cod');
    const [showRazorpayNotice, setShowRazorpayNotice] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        street: '', 
        city: '',
        state: '',
        zipCode: '',
        country: '',
        phone: ''
    });

    const onChangeHandler = (e)=>{
        const name = e.target.name;
        const value = e.target.value;

        setFormData(data => ({ ...data, [name]: value }));

    }

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        if (method === 'razorpay') {
            setShowRazorpayNotice(true);
            return;
        }

        try {

            let orderItems = []
            for (const items in cartItems) {
                for(const item in cartItems[items]){
                    if(cartItems[items][item] > 0){
                        const itemInfo = structuredClone(products.find(product => product._id === items))
                        if(itemInfo){
                            itemInfo.size = item,
                            itemInfo.quantity = cartItems[items][item]
                            orderItems.push(itemInfo);
                        }
                    }
                }
            }
            
            let orderData = {
                address: formData,
                items: orderItems,
                amount: getCartAmount() + delivery_fee
            }

            switch(method){

                //API calls for COD
                case 'cod': {
                    const response = await axios.post(backendUrl + '/api/order/place', orderData, {headers:{token}});
                    if(response.data.success){
                        setCartItems({})
                        navigate('/orders');
                    } else{
                        toast.error(response.data.message || 'Unable to place order.');
                    }

                    break;
                }
                case 'stripe': {
                    const responseStripe = await axios.post(backendUrl + '/api/order/stripe', orderData, {headers: {token}});
                    if(responseStripe.data.success){
                        const {session_url} = responseStripe.data
                        window.location.replace(session_url);
                    }else{
                        toast.error(responseStripe.data.message);
                    }

                    break;
                }

                default: 
                    toast.error('The selected payment method is not available yet.');
                    break
            }

        } catch (err) {
            console.log(err)
            toast.error(err.response?.data?.message || err.message || 'Unable to place order.');
        }
    };

    if (showRazorpayNotice) {
        return <RazorpayUnavailable onBack={() => setShowRazorpayNotice(false)} />;
    }

    return (
        <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 border-top'>
            {/* ------------------leftside----------------- */}
            <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">

                <div className="text-xl sm:text-2xl my-3 ">
                    <Title text1={'DELIVERY'} text2={'INFORMATION'}/>
                </div>
                <div className="flex gap-3">
                    <input required onChange={onChangeHandler} value={formData.firstName} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="firstName" placeholder="First name" />
                    <input required onChange={onChangeHandler} value={formData.lastName} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="lastName" placeholder="Last name" />
                </div>
                    <input required onChange={onChangeHandler} value={formData.email} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="email" name="email" placeholder="email address" />
                    <input required onChange={onChangeHandler} value={formData.street} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="street" placeholder="street" />
                <div className="flex gap-3">
                    <input required onChange={onChangeHandler} value={formData.city} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="city" placeholder="City" />
                    <input required onChange={onChangeHandler} value={formData.state} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="state" placeholder="State" />
                </div>
                <div className="flex gap-3">
                    <input required onChange={onChangeHandler} value={formData.zipCode} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="zipCode" placeholder="Zipcode" />
                    <input required onChange={onChangeHandler} value={formData.country} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="text" name="country" placeholder="Country" />
                </div>
                    <input required onChange={onChangeHandler} value={formData.phone} className="border border-gray-300 rounded py-1.5 px-3.5 w-full" type="tel" name="phone" placeholder="phone" />
                    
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
                        <div onClick={()=>setMethod('razorpay')} className="flex item-center gap-3 border p-2 px-3 cursor-pointer">
                            <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''} `}></p>
                            <SiRazorpay className="h-8 w-16 text-[#635BFF]" title="Stripe" />
                        </div>
                        <div onClick={()=>setMethod('cod')} className="flex item-center gap-3 border p-2 px-3 cursor-pointer">
                            <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod'? 'bg-green-400' : ''} `}></p>
                            <p className="text-gray-500 text-sm font-medium mx-4">CASH ON DELIVERY</p>
                        </div>
                    </div>

                    <div className="w-full text-end mt-8">
                        <button type="submit" className="bg-black text-white px-16 py-3 text-sm">PLACE ORDER</button>
                    </div>
                </div>
            </div>
        </form>
    )
}

export default PlaceOrder
