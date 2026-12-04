import { useContext } from 'react'
import { shopContext } from '../context/Shopcontext'
import Title from '../components/Title';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Orders = () => {

    const {backendUrl, currency, token} = useContext(shopContext);

    const [orderData, setOrderData] = useState([]);
    const [trackingOrderId, setTrackingOrderId] = useState('');

    useEffect(() => {
        let isCurrent = true;

        const loadOrderData = async () => {
            if (!token) {
                setOrderData([]);
                return;
            }

            try {
                const response = await axios.post(
                    backendUrl + '/api/order/userorders',
                    {},
                    { headers: { token } }
                );

                if (!isCurrent) return;
                if (!response.data.success) {
                    toast.error(response.data.message || 'Unable to load your orders.');
                    return;
                }

                setOrderData((response.data.orders || []).flatMap((order) =>
                    (order.items || []).map((item, index) => ({
                        ...item,
                        orderItemId: `${order._id}-${index}`,
                        orderId: order._id,
                        orderDate: order.date,
                        orderStatus: order.status
                    }))
                ));
            } catch (err) {
                if (!isCurrent) return;
                toast.error(err.response?.data?.message || err.message || 'Unable to load your orders.');
            }
        };

        loadOrderData();
        return () => {
            isCurrent = false;
        };
    }, [backendUrl, token]);

    const trackOrder = async (orderId) => {
        setTrackingOrderId(orderId);
        try {
            const response = await axios.post(
                backendUrl + '/api/order/track',
                { orderId },
                { headers: { token } }
            );

            if (!response.data.success) {
                toast.error(response.data.message || 'Unable to fetch delivery status.');
                return;
            }

            setOrderData((currentOrders) => currentOrders.map((item) =>
                item.orderId === orderId
                    ? { ...item, orderStatus: response.data.status }
                    : item
            ));
            toast.success(`Delivery status: ${response.data.status}`);
        } catch (err) {
            toast.error(err.response?.data?.message || err.message || 'Unable to fetch delivery status.');
        } finally {
            setTrackingOrderId('');
        }
    };

    return (
        <div className='border-t pt-16'>

            <div className='text-2xl'>
                <Title text1={'MY'} text2={'ORDERS'} />
            </div>
            <div className=''>
                {
                orderData.length === 0 ? (
                    <p className='py-8 text-gray-500'>No orders found.</p>
                ) : orderData.map((item)=>(
                    <div key={item.orderItemId} className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:item-center md:justify-between gap-4'>
                        <div className='flex item-start gap-6 text-sm'>
                            <img className='w-16 sm:w-20' src={Array.isArray(item.image) ? item.image[0] : item.image} alt={item.name} />
                            <div>
                                <p className='sm:text-base font-medium'>{item.name}</p>
                                <div className='flex item-center gap-3 mt-2 text-base text-gray-700'>
                                    <p className='text-lg'>{currency}{Number(item.price).toFixed(2)}</p>
                                    <p>Quantity: {item.quantity}</p>
                                    <p>Size: {item.size}</p>
                                </div>
                                <p className='mt-2'>Date: <span className='text-gray-400'>{item.orderDate ? new Date(item.orderDate).toLocaleDateString() : '—'}</span></p>
                            </div>

                        </div>
                        <div className='md:w-1/2 flex justify-between'>
                        <div className='flex item-center gap-2'>
                            <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
                            <p className='text-sm text-base'>{item.orderStatus}</p>
                        </div>
                        <button
                            onClick={() => trackOrder(item.orderId)}
                            disabled={trackingOrderId !== '' || !token}
                            className='border px-4 py-2 text-sm font-medium rounded-sm disabled:opacity-50'
                        >
                            {trackingOrderId === item.orderId ? 'Fetching...' : 'Track Order'}
                        </button>

                        </div>
                    </div>
                ))
                }
            </div>

        </div>
    )
}

export default Orders
