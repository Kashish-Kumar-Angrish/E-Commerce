import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { BackendURL, currency } from "../config";
import { assets } from "../assets/assets";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    let isCurrent = true;

    const fetchAllOrders = async () => {
      if (!token) {
        setOrders([]);
        return;
      }

      try {
        const response = await axios.post(
          BackendURL + "/api/order/list",
          {},
          { headers: { token } }
        );

        if (!isCurrent) return;
        if (response.data.success) {
          setOrders(response.data.orders);
        } else {
          toast.error(response.data.message || "Unable to load orders.");
        }
      } catch (err) {
        if (!isCurrent) return;
        toast.error(err.response?.data?.message || err.message || "Unable to load orders.");
      }
    };

    fetchAllOrders();
    return () => {
      isCurrent = false;
    };
  
}, [token]);

  const statusHandler = async (event, orderId) => {
    const status = event.target.value;

    try {
      const response = await axios.post(
        BackendURL + "/api/order/status",
        { orderId, status },
        { headers: { token } }
      );

      if (response.data.success) {
        setOrders((currentOrders) =>
          currentOrders.map((order) =>
            order._id === orderId ? { ...order, status } : order
          )
        );
      } else {
        toast.error(response.data.message || "Unable to update order status.");
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          err.message ||
          "Unable to update order status."
      );
    }
  }

  return (
    <div>
      <h3>Order Page</h3>

      <div>
        {orders.map((order, index) => (
          <div className="grid grid-col-1 sm:grid-col-[05fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700" key={index}>
            <img className="w-12" src={assets.parcel_icon} alt="" />

            <div>
              <div>
                {order.items.map((item, itemIndex) => (
                  <p className="py-0.5" key={itemIndex}>
                    {item.name} x {item.quantity}
                  </p>
                ))}
              </div>
              <p className="mt-3 mb-2 font-medium">{order.address.firstName + " " + order.address.lastName}</p>
              <div>
                <p>{order.address.street + ","}</p>
                <p>{order.address.state + ", " + order.address.country + ", " + order.address.zipCode}</p>
              </div>
              <p>{order.address.phone}</p>
            </div>

            <div>
              <p className="text-sm sm:text-[15px]">Items: {order.items.length}</p>
              <p className="mt-3">Method: {order.paymentMethod}</p>
              <p>Payment: {order.payment ? 'done': 'Pending'}</p>
              <p>Date: {new Date(order.date).toLocaleDateString()}</p>
            </div>

            <p className="text-sm sm:text-15px">{currency} {order.amount}</p>
            <select onChange={(event)=>statusHandler(event, order._id)} value={order.status} className="p-2 font-semibold">
              <option value="Order Placed">Order Placed</option>
              <option value="Packing">Packing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
