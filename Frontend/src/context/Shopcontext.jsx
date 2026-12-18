import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { shopContext } from './shopContext';

const ShopContextProvider = (props) => {

    const currency = '$'
    const delivery_fee = 10;
    const backendUrl = (import.meta.env.VITE_BACKEND_URL || 'https://e-commerce-9dpc.onrender.com').replace(/\/+$/, '');
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems, setCartItems] = useState({});
    const [products, setProducts] = useState([]);
    const [token, setToken] = useState(() => localStorage.getItem('token') || '');

    const addToCart = async (itemId, size) => {

        if (!token) {
            toast.error('Please log in before adding items to your cart.');
            return;
        }

        if(!size){
            toast.error('Select Product size');
            return;
        }

        setCartItems((currentCart) => ({
            ...currentCart,
            [itemId]: {
                ...currentCart[itemId],
                [size]: (Number(currentCart[itemId]?.[size]) || 0) + 1
            }
        }));

        try {
            await axios.post(backendUrl + '/api/cart/add', {itemId, size}, {headers: {token}});
        } catch (err) {
            console.log(err);
            toast.error(err.response?.data?.message || err.message);
        }

    }

    const getCardCount = () => Object.values(cartItems).reduce((total, sizes) => {
        return total + Object.values(sizes).reduce((itemTotal, quantity) => {
            const parsedQuantity = Number(quantity);
            return itemTotal + (Number.isFinite(parsedQuantity) && parsedQuantity > 0 ? parsedQuantity : 0);
        }, 0);
    }, 0);

    const updateCartState = (currentCart, itemId, size, quantity) => {
        const cartData = structuredClone(currentCart);
        if (!cartData[itemId]?.[size]) return cartData;

        if (quantity === 0) {
            delete cartData[itemId][size];
            if (Object.keys(cartData[itemId]).length === 0) {
                delete cartData[itemId];
            }
        } else {
            cartData[itemId][size] = quantity;
        }

        return cartData;
    }

    const updateQuantity = async (itemId, size, quantity) => {
        const parsedQuantity = Number(quantity);
        if (!Number.isInteger(parsedQuantity) || parsedQuantity < 0) return;

        setCartItems((currentCart) => updateCartState(currentCart, itemId, size, parsedQuantity));
        
        if (!token) return;

        try {
            await axios.post(backendUrl + '/api/cart/update', {itemId, size, quantity: parsedQuantity}, {headers: {token}});
        } catch (err) {
            console.log(err);
            toast.error(err.response?.data?.message || err.message);
        }
    }

    const getCartAmount = () => {
        let totalAmount = 0;

        for (const [itemId, sizes] of Object.entries(cartItems)) {
            const itemInfo = products.find((product) => product._id === itemId);
            if (!itemInfo) continue;

            for (const quantity of Object.values(sizes)) {
                const parsedQuantity = Number(quantity);
                if (Number.isFinite(parsedQuantity) && parsedQuantity > 0) {
                    totalAmount += itemInfo.price * parsedQuantity;
                }
            }
        }

        return totalAmount;
    }

    useEffect(() => {
        let isCurrent = true;
        const loadProducts = async () => {
            try {
                const response = await axios.get(backendUrl + '/api/product/list');
                if (!isCurrent) return;

                if (response.data.success) {
                    setProducts(response.data.products);
                } else {
                    toast.error(response.data.message);
                }
            } catch (err) {
                if (!isCurrent) return;
                console.log(err);
                toast.error(err.response?.data?.message || err.message);
            }
        };

        loadProducts();
        return () => {
            isCurrent = false;
        };
    }, [backendUrl])

    useEffect(() => {
        if (!token) return;

        let isCurrent = true;
        const loadUserCart = async () => {
            try {
                const response = await axios.post(backendUrl + '/api/cart/get', {}, {headers: {token}});
                if (!isCurrent) return;

                if (response.data.success) {
                    setCartItems(response.data.cartData);
                } else {
                    toast.error(response.data.message || 'Unable to load your cart.');
                }
            } catch (err) {
                if (!isCurrent) return;
                console.log(err);
                toast.error(err.response?.data?.message || err.message);
            }
        };

        loadUserCart();
        return () => {
            isCurrent = false;
        };
    }, [backendUrl, token])

    const value = {
        products, currency, delivery_fee,
        search, setSearch, showSearch, setShowSearch, cartItems, addToCart,
        getCardCount, updateQuantity, getCartAmount, backendUrl,
        setToken, token, setCartItems
    }

    return (
        <shopContext.Provider value={value}>
            {props.children}
        </shopContext.Provider>
    )

}

export default ShopContextProvider;